// Posts about the post-quantum cryptography warning (NSA/CISA/ONCD, Dec 2, 2026) and the scam that rides on it.
// Sources: The Record (Dec 2, 2026), Federal News Network (Dec 3), Euronews (Dec 3), HackRead (May 17, 2026).
const LETTER = { sender: '“[wallet brand] Security”', channel: 'Letter · QR code', writtenFrom: 'HackRead’s report on fake “Quantum Resistance” letters (May 17, 2026)',
  text: '{{1|Mandatory Quantum Resistance update.}} Your device must be upgraded {{2|before [date]}} or your wallet will stop working. {{3|Scan the QR code}} and confirm your 24-word recovery phrase.' };
const LETTER_X = { ...LETTER, text: '{{1|Mandatory Quantum Resistance update.}} Upgrade {{2|before [date]}} or your wallet stops working. {{3|Scan the QR code}} and confirm your recovery phrase.' };

export const QUANTUM = [
  { id: 'w49-sat-quantum-scam', week: '2026-12-W49', entry: null, seed: 1601, slides: [
    { type: 'cover', eyebrow: '<b>Scam alert</b> · the quantum panic', title: '“Urgent quantum\nsecurity update”', sub: 'This week’s encryption news is real. The “update” letters and messages that follow it are not.', icon: 'asks_for_code' },
    { type: 'message', eyebrow: '<b>How it reads</b> · 2 of 4', msg: LETTER, notes: ['Real news as the hook', 'A deadline', 'It wants your recovery phrase'] },
    { type: 'todo', eyebrow: '<b>What to do</b> · 3 of 4', items: ['The NSA and CISA say there is [[no immediate threat]] to today’s encryption.', 'No real company asks for your recovery phrase. Not by letter, QR code, call or website.', 'No “quantum update” needs your seed phrase.', 'Already typed it in? Move your funds to a new wallet with a new phrase, now.'] },
    { type: 'cta', eyebrow: 'Send us yours · 4 of 4', url: 'scamdb.dev/catalogue/ch/krypto-wallet-brief-quantum-resistance' },
    { type: 'messageX', size: 'x', eyebrow: '<b>Scam alert</b> · the quantum panic', title: 'Nobody needs your recovery phrase', msg: LETTER_X, notes: ['Real news as the hook', 'A deadline', 'It wants your recovery phrase'] },
  ] },
];
