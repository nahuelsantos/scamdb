// Australia, Dec 2026: the wave of outages and breaches, and the "security" calls that ride on it.
// Sources: ABC News, "Banks, super funds and insurers called to emergency briefing on cyber attacks" (2026-12-10);
// Yahoo News Australia / NCA NewsWire, "Big call after major Aus bank outage" (2026-12-12);
// CommBank, "Latest scam, fraud and security alerts" (December 2026 alerts, page updated 2026-12-15).
const CALL = { sender: '“[bank] Security”', channel: 'Phone call', writtenFrom: 'CommBank’s December 2026 scam alerts',
  text: 'This is [bank] Security. {{1|After the recent cyber attacks,}} someone is trying to access your account. {{2|Move your money to a new account to keep it safe}}, and {{3|approve the notification we just sent you.}}' };

export const AUSTRALIA = [
  { id: 'w51-thu-au-bank-calls', week: '2026-12-W51', entry: null, seed: 1801, slides: [
    { type: 'cover', eyebrow: '<b>Australia</b> · after the cyber attacks', title: 'Outages and breaches.\nThen the calls.', sub: 'A wave of attacks hit Australian companies this month. Scammers use the headlines to sound like someone you trust.', icon: 'phone' },
    { type: 'list', eyebrow: '<b>What’s real</b> · 2 of 5', title: 'The news so far', itemSize: 36,
      items: [['Dec 9', 'NAB online banking down after a DDoS attack. No customer data compromised, NAB says.'], ['Dec', 'Woolworths and Australia Post report cyber breaches.'], ['Dec 12', 'CommBank app down for hours: “not related to a cyber incident”, the bank says.']],
      note: 'Sources: ABC News (Dec 10, 2026); NCA NewsWire via Yahoo News (Dec 12, 2026).' },
    { type: 'message', eyebrow: '<b>The call that follows</b> · 3 of 5', msg: CALL, notes: ['The news as cover', 'Move your money “to keep it safe”', 'Approve a notification'] },
    { type: 'todo', eyebrow: '<b>What to do</b> · 4 of 5', title: 'What to do', items: ['Banks never ask you to [[move money to keep it safe]].', 'Hang up. Call the number on your card, or use the app.', 'Never approve a notification or share a code for someone who called you.', 'They know your name? After a breach, that’s not proof.'] },
    { type: 'cta', eyebrow: 'Send us yours · 5 of 5' },
    { type: 'messageX', size: 'x', eyebrow: '<b>Australia</b> · after the cyber attacks', title: 'Hang up on the “security” call', msg: CALL, notes: ['The news as cover', 'Move your money “to keep it safe”', 'Approve a notification'] },
  ] },
];
