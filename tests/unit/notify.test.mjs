import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { summaryText, discordWebhook, readEnv, notify } from '../../lib/notify.js';

const RUN = { ok: true, candidates: 12, added: 3, known: 9, error: null,
  sources: [{ id: 'nl-fraudehelpdesk', ok: true, kept: 2, total: 10 }, { id: 'au-scamwatch', ok: true, kept: 1, total: 5 }, { id: 'it-commissariato-ps', ok: false, kept: 0, total: 0, error: 'HTTP 503' }] };
const DATE = new Date('2026-12-04T06:37:00Z');

test('the summary says what was added, which sources failed, and links to the review page', () => {
  const t = summaryText(RUN, { date: DATE, settingsNote: '2 switches from the review page applied' });
  assert.match(t, /^scamdb collector, 2026-12-04: 3 new in the review queue \(12 found, 9 already there\)\./);
  assert.match(t, /Sources: 2 read, 1 failed\./);
  assert.match(t, /- it-commissariato-ps: HTTP 503/);
  assert.match(t, /Kept per source: nl-fraudehelpdesk 2, au-scamwatch 1\./);
  assert.match(t, /2 switches from the review page applied\./);
  assert.match(t, /Review them: https:\/\/scamdb\.dev\/review\//);
});
test('a failed run says so first; nothing new means no review link', () => {
  const t = summaryText({ ...RUN, ok: false, added: 0, error: 'sending failed: HTTP 503' }, { date: DATE });
  assert.match(t, /the run FAILED \(sending failed: HTTP 503\)/);
  assert.doesNotMatch(t, /Review them/);
});
test('only real Discord webhook addresses are accepted', () => {
  assert.ok(discordWebhook('https://discord.com/api/webhooks/123456789/abc-DEF_1\n'));
  for (const bad of ['http://discord.com/api/webhooks/1/a', 'https://evil.example/api/webhooks/1/a', 'https://discord.com/channels/1/2', 'not a url'])
    assert.equal(discordWebhook(bad), null, bad);
});
test('resend.env is read as KEY=value lines', () => {
  assert.deepEqual(readEnv('# mail\nRESEND_API_KEY=re_x\nMAIL_FROM="scamdb <c@x.dev>"\nMAIL_TO=a@x.dev, b@x.dev\n'), { RESEND_API_KEY: 're_x', MAIL_FROM: 'scamdb <c@x.dev>', MAIL_TO: 'a@x.dev, b@x.dev' });
});
test('notify sends to Discord and by email, without pings, and reports each', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'notify-'));
  writeFileSync(join(dir, 'discord-webhook'), 'https://discord.com/api/webhooks/1/tok');
  writeFileSync(join(dir, 'resend.env'), 'RESEND_API_KEY=re_test\nMAIL_FROM=scamdb <c@x.dev>\nMAIL_TO=me@x.dev\n');
  const calls = [];
  const fake = async (url, init) => { calls.push({ url, init, body: JSON.parse(init.body) }); return { ok: true, status: 200 }; };
  const out = await notify('hello @everyone', dir, { fetch: fake, subject: 'scamdb collector: 3 new' });
  assert.deepEqual(out, ['discord: sent', 'email: sent']);
  assert.deepEqual(calls[0].body.allowed_mentions, { parse: [] });
  assert.equal(calls[1].url, 'https://api.resend.com/emails');
  assert.equal(calls[1].init.headers.authorization, 'Bearer re_test');
  assert.deepEqual(calls[1].body, { from: 'scamdb <c@x.dev>', to: ['me@x.dev'], subject: 'scamdb collector: 3 new', text: 'hello @everyone' });
});
test('with no folder or no files nothing is sent; a bad file is reported, a failure is not fatal', async () => {
  assert.deepEqual(await notify('x', undefined), []);
  assert.deepEqual(await notify('x', mkdtempSync(join(tmpdir(), 'notify-'))), []);
  const dir = mkdtempSync(join(tmpdir(), 'notify-'));
  writeFileSync(join(dir, 'discord-webhook'), 'https://example.com/hook');
  writeFileSync(join(dir, 'resend.env'), 'RESEND_API_KEY=re_x\n');
  assert.deepEqual(await notify('x', dir, { fetch: async () => { throw new Error('should not be called'); } }),
    ['discord: not sent (the file is not a Discord webhook address)', 'email: not sent (resend.env needs RESEND_API_KEY, MAIL_FROM and MAIL_TO)']);
  writeFileSync(join(dir, 'discord-webhook'), 'https://discord.com/api/webhooks/1/tok');
  assert.deepEqual(await notify('x', dir, { fetch: async () => ({ ok: false, status: 404 }) }).then((r) => r[0]), 'discord: FAILED (HTTP 404)');
});
