// The collector's run summary, sent to the owner after each run: to a Discord channel (a webhook) and/or by email
// (Resend). Where to send lives on the machine that runs the collector, in a folder only it can read, never in this
// repository:
//   <dir>/discord-webhook   one line, https://discord.com/api/webhooks/<id>/<token>
//   <dir>/resend.env        RESEND_API_KEY=re_..., MAIL_FROM=scamdb <collector@your-domain>, MAIL_TO=you@example.com
// Both are optional; with neither file, nothing is sent. Sending is best effort: a failure is logged, never fatal.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const REVIEW = 'https://scamdb.dev/review/';

/** The summary as plain text (Discord and email both take it). `run` is what the collector reports to scamdb. */
export function summaryText(run, { settingsNote = null, date = new Date() } = {}) {
  const day = date.toISOString().slice(0, 10);
  const failed = run.sources.filter((s) => !s.ok);
  const head = run.ok
    ? `scamdb collector, ${day}: ${run.added} new in the review queue (${run.candidates} found, ${run.known} already there).`
    : `scamdb collector, ${day}: the run FAILED (${run.error}). ${run.added} new in the review queue.`;
  const lines = [head, `Sources: ${run.sources.length - failed.length} read, ${failed.length} failed.`];
  for (const s of failed) lines.push(`- ${s.id}: ${s.error}`);
  const busy = run.sources.filter((s) => s.ok && s.kept > 0).map((s) => `${s.id} ${s.kept}`);
  if (busy.length) lines.push(`Kept per source: ${busy.join(', ')}.`);
  if (settingsNote) lines.push(settingsNote.charAt(0).toUpperCase() + settingsNote.slice(1) + '.');
  if (run.added > 0) lines.push(`Review them: ${REVIEW}`);
  return lines.join('\n');
}

/** A Discord webhook address, or null when the text is not one (nothing is ever sent anywhere else). */
export function discordWebhook(text) {
  try {
    const u = new URL(String(text).trim());
    const ok = u.protocol === 'https:' && ['discord.com', 'discordapp.com', 'ptb.discord.com', 'canary.discord.com'].includes(u.hostname)
      && /^\/api\/webhooks\/\d+\/[\w-]+\/?$/.test(u.pathname);
    return ok ? u.toString() : null;
  } catch { return null; }
}

/** KEY=value lines (quotes optional; # comments). */
export function readEnv(text) {
  const out = {};
  for (const line of String(text).split('\n')) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !line.trim().startsWith('#')) out[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
  return out;
}

/** Sends `text` wherever `dir` says. Returns one line per destination for the log, e.g. ["discord: sent"]. */
export async function notify(text, dir, { fetch: f = fetch, subject = 'scamdb collector' } = {}) {
  const results = [];
  if (!dir || !existsSync(dir)) return results;
  const timeout = () => AbortSignal.timeout(20000);
  const discordFile = join(dir, 'discord-webhook');
  if (existsSync(discordFile)) {
    const url = discordWebhook(readFileSync(discordFile, 'utf8'));
    if (!url) results.push('discord: not sent (the file is not a Discord webhook address)');
    else {
      try {
        // Discord takes up to 2000 characters; no pings, whatever the text says.
        const r = await f(url, { method: 'POST', headers: { 'content-type': 'application/json' }, signal: timeout(),
          body: JSON.stringify({ content: text.slice(0, 1990), allowed_mentions: { parse: [] } }) });
        results.push(r.ok ? 'discord: sent' : `discord: FAILED (HTTP ${r.status})`);
      } catch (e) { results.push(`discord: FAILED (${e.message})`); }
    }
  }
  const mailFile = join(dir, 'resend.env');
  if (existsSync(mailFile)) {
    const env = readEnv(readFileSync(mailFile, 'utf8'));
    if (!env.RESEND_API_KEY || !env.MAIL_FROM || !env.MAIL_TO) results.push('email: not sent (resend.env needs RESEND_API_KEY, MAIL_FROM and MAIL_TO)');
    else {
      try {
        const r = await f('https://api.resend.com/emails', { method: 'POST', signal: timeout(),
          headers: { 'content-type': 'application/json', authorization: `Bearer ${env.RESEND_API_KEY}` },
          body: JSON.stringify({ from: env.MAIL_FROM, to: env.MAIL_TO.split(',').map((s) => s.trim()).filter(Boolean), subject, text }) });
        results.push(r.ok ? 'email: sent' : `email: FAILED (HTTP ${r.status})`);
      } catch (e) { results.push(`email: FAILED (${e.message})`); }
    }
  }
  return results;
}
