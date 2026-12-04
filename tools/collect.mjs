#!/usr/bin/env node
// Source collector: reads the allowed feeds in sources/registry.json and sends scam-related items to the private review
// queue (POST /v1/collect). It runs on the owner's home lab (some sites refuse cloud servers); see docs/sources.md.
// No dependencies beyond Node 22, so it runs from a plain checkout.
//
//   node tools/collect.mjs [--where home|cloud] [--only fr-a,fr-b] [--days 3] [--dry-run]
//
// Env: SCAMDB_COLLECTOR_TOKEN or SCAMDB_COLLECTOR_TOKEN_FILE (not needed with --dry-run),
//      SCAMDB_COLLECT_URL (default https://scamdb.dev/v1/collect),
//      SCAMDB_NOTIFY_DIR (optional: a folder with discord-webhook and/or resend.env; see lib/notify.js).
import { readFileSync } from 'node:fs';
import { parseItems, sourcesFor, candidates, checkRegistry } from '../lib/collect.js';
import { READERS, readPage } from '../lib/readers.js';
import { summaryText, notify } from '../lib/notify.js';

const args = process.argv.slice(2);
const value = (n, d = null) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const root = new URL('..', import.meta.url).pathname;
const registry = JSON.parse(readFileSync(`${root}sources/registry.json`, 'utf8'));
const where = value('--where', 'home');
const only = value('--only')?.split(',') ?? null;
const days = Number(value('--days', '3'));
const dry = args.includes('--dry-run');
const endpoint = process.env.SCAMDB_COLLECT_URL ?? 'https://scamdb.dev/v1/collect';
const UA = 'linux:scamdb-collector:1.0 (read-only, one small run a day; +https://scamdb.dev/docs/)';
const BATCH = 50;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const problems = checkRegistry(registry, READERS);
if (problems.length) { console.error(`sources/registry.json is not valid:\n  ${problems.join('\n  ')}`); process.exit(2); }

let token = process.env.SCAMDB_COLLECTOR_TOKEN ?? '';
if (!token && process.env.SCAMDB_COLLECTOR_TOKEN_FILE) token = readFileSync(process.env.SCAMDB_COLLECTOR_TOKEN_FILE, 'utf8').trim();
if (!dry && token.length < 32) { console.error('No collector token: set SCAMDB_COLLECTOR_TOKEN_FILE (or use --dry-run).'); process.exit(2); }

// Reddit asks unauthenticated readers to go slowly (staysy-social learned 8 s); other sites get 2 s.
const delayFor = (url) => (/reddit\.com$/.test(new URL(url).hostname) ? 8000 : 2000);
let last = 0;
async function get(url, { page = false } = {}) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const wait = last + delayFor(url) - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
    const r = await fetch(url, { headers: { 'user-agent': UA, accept: page ? 'text/html' : 'application/rss+xml, application/atom+xml, text/xml;q=0.9' }, signal: AbortSignal.timeout(25000) });
    if (r.status === 429 && attempt === 0) { await sleep(Math.min(Number(r.headers.get('retry-after')) || 30, 60) * 1000); continue; }
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const text = await r.text();
    if (!page && !/<(rss|feed|rdf:RDF)\b/i.test(text.slice(0, 2000))) throw new Error('not a feed (a bot check page?)');
    return text;
  }
  throw new Error('HTTP 429 twice');
}

const startedAt = new Date().toISOString();
const since = new Date(Date.now() - days * 86400000).toISOString();
const found = [], health = [];
// The switches flipped on the review page override the registry's `allowed` (GET /v1/collect/settings). If scamdb
// cannot be reached, the run uses the registry as it is and says so.
let settingsNote = null;
if (!dry) {
  try {
    const r = await fetch(`${endpoint.replace(/\/+$/, '')}/settings`, { headers: { authorization: `Bearer ${token}`, 'user-agent': UA }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const over = new Map((await r.json()).settings.map((x) => [x.id, x.allowed]));
    for (const src of registry.sources) if (over.has(src.id)) src.allowed = over.get(src.id);
    if (over.size) settingsNote = `${over.size} switch${over.size === 1 ? '' : 'es'} from the review page applied`;
  } catch (e) { settingsNote = `review-page switches not read (${e.message}); using the registry as it is`; }
}
for (const s of sourcesFor(registry, where, only)) {
  try {
    const items = s.reader ? readPage(s.reader, await get(s.feed, { page: true }), s.feed) : parseItems(await get(s.feed));
    // A source may look further back (`days` in the registry), for sites that publish a few items a week; the queue
    // never adds a link twice, so a longer window only fills gaps.
    const kept = candidates(items, s, { since: s.days > days ? new Date(Date.now() - s.days * 86400000).toISOString() : since });
    found.push(...kept);
    health.push({ id: s.id, ok: true, kept: kept.length, total: items.length });
  } catch (e) { health.push({ id: s.id, ok: false, kept: 0, total: 0, error: e.message }); }
}

// Sends to scamdb, retrying network failures and 5xx answers (3 tries, 5 s then 20 s apart). The run takes minutes, so a
// connection opened at the start (for the switches) may have been dropped by a home router or Cloudflare by now; a
// retry gets a fresh one. Safe to repeat: the queue never adds a link twice.
async function postScamdb(url, payload) {
  let last;
  for (const wait of [0, 5000, 20000]) {
    if (wait) await sleep(wait);
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}`, 'user-agent': UA, connection: 'close' },
        body: JSON.stringify(payload), signal: AbortSignal.timeout(30000) });
      const body = await r.json().catch(() => ({}));
      if (r.ok) return body;
      last = new Error(`HTTP ${r.status} ${body.error ?? ''}`.trim());
      if (r.status < 500) throw last; // a refusal (bad token, bad data) will not change on a retry
    } catch (e) {
      if (e === last) throw e;
      const cause = e.cause?.code ?? e.cause?.message;
      last = new Error(cause ? `${e.message} (${cause})` : e.message);
    }
  }
  throw last;
}

let added = 0, known = 0, sendError = null;
if (dry) {
  for (const c of found) console.log(`${c.source}\t${c.score}\t${c.publishedAt?.slice(0, 10) ?? '?'}\t${c.title}\n\t${c.url}`);
} else {
  for (let i = 0; i < found.length && !sendError; i += BATCH) {
    try {
      const body = await postScamdb(endpoint, { items: found.slice(i, i + BATCH) });
      added += body.added ?? 0; known += body.known ?? 0;
    } catch (e) { sendError = e.message; }
  }
}

const allFailed = health.length > 0 && health.every((h) => !h.ok);
// Tell scamdb how the run went, for the review page's Runs and Sources tabs. Best effort: a failure here is only logged.
let reportError = null, notified = [];
if (!dry) {
  const run = { startedAt, host: process.env.SCAMDB_COLLECTOR_HOST ?? where, ok: !sendError && !allFailed, candidates: found.length, added, known,
    error: sendError ? `sending failed: ${sendError}` : allFailed ? 'every source failed' : null, sources: health };
  try { await postScamdb(`${endpoint.replace(/\/+$/, '')}/run`, run); } catch (e) { reportError = e.message; }
  // The owner's notification (Discord and/or email), when the machine running this has said where.
  const subject = run.ok ? `scamdb collector: ${added} new` : 'scamdb collector: run FAILED';
  notified = await notify(summaryText(run, { settingsNote }), process.env.SCAMDB_NOTIFY_DIR, { subject });
}

console.log(`scamdb collector (${where}${dry ? ', dry run' : ''}): ${found.length} candidates${dry ? '' : `, ${added} new in the review queue, ${known} already there`}`);
for (const h of health) console.log(`  ${h.id}: ${h.ok ? `${h.kept} of ${h.total} kept` : `FAILED (${h.error})`}`);
if (sendError) console.log(`  sending FAILED: ${sendError}`);
if (reportError) console.log(`  run summary not stored: ${reportError}`);
if (settingsNote) console.log(`  ${settingsNote}`);
for (const n of notified) console.log(`  ${n}`);
process.exit(sendError || allFailed ? 1 : 0);
