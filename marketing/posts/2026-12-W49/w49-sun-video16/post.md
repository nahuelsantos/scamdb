# Sun Dec 6 · Video 16: The post-quantum warning, for developers (Reel + X video)

- **File:** `marketing/videos/video16/scamdb-video16-post-quantum-devs.mp4` (62 s). Cover: `marketing/videos/video16/cover.png`
- **Sources:** NSA, CISA and ONCD joint statement, Dec 2, 2026 (“do not present an immediate and widespread threat”),
  reported by The Record (Dec 2, 2026) https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance
  and Federal News Network (Dec 3, 2026). Company statement: Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft,
  OpenAI and Oracle. RSA-3072 as a stopgap: NSA guidance, per The Record. ML-KEM = NIST FIPS 203, ML-DSA = NIST FIPS 204
  (Aug 2024). X25519MLKEM768 needs OpenSSL 3.5 or later.
- **Voice:** AI-generated from the founder's own voice. Disclosed in the caption (no AI label).

## Instagram Reel

```ig
The post-quantum warning, for developers, in one minute.

What it isn’t: RSA and elliptic curves are not broken today. In the agencies’ own words, the new findings “do not present an immediate and widespread threat”.

What it is: harvest now, decrypt later. Traffic recorded today could be read once quantum attacks arrive.

Three steps:
1. Inventory where you use RSA, ECDSA and ECDH: TLS, SSH, JWT signing, code signing.
2. Turn on hybrid key exchange (X25519MLKEM768). Recent browsers, OpenSSL 3.5+ and Cloudflare support it.
3. Plan signatures next: ML-DSA (NIST FIPS 204).

For everyone else: the next scam is a fake “quantum update”. Nobody needs your recovery phrase.

Building something on scamdb? The data and API are open: scamdb.dev (link in bio).
Voice: AI, made from my own.

#postquantum #cryptography #infosec #developers
```

## X

```x
Post-quantum warning, for devs:

- RSA/ECC aren’t broken today
- Risk: harvest now, decrypt later
- Inventory RSA/ECDSA/ECDH
- Enable X25519MLKEM768
- Plan ML-DSA (FIPS 204)

Everyone else: no “quantum update” needs your seed phrase.

(Voice: AI, made from my own.) #PQC
```
