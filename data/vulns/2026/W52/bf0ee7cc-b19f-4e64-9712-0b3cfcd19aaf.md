---
{
  "uuid": "bf0ee7cc-b19f-4e64-9712-0b3cfcd19aaf",
  "ids": [
    "CVE-2026-160579"
  ],
  "title": "NASA CryptoLib through 1.5.2 contains a key/nonce reuse vulnerability in Crypto_increment() that silently resets an overflowing Security ...",
  "summary": "NASA CryptoLib through 1.5.2 contains a key/nonce reuse vulnerability in Crypto_increment() that silently resets an overflowing Security Association IV counter to zero and returns success. Attackers observing TC, TM or AOS links using short IV fields can exploit AES-GCM nonce reuse after about 2^32 frames to recover plaintext relationships and forge authenticated frames.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.4,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N",
  "os": [],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160579",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160579"
    },
    {
      "kind": "reference",
      "url": "https://github.com/nasa/CryptoLib/blob/v1.5.2/src/core/crypto.c#L238-L267",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/nasa/CryptoLib/blob/v1.5.2/src/core/crypto_tc.c#L606-L624",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/nasa/CryptoLib/issues/583",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/nasa-cryptolib-through-1.5.2-aes-gcm-nonce-reuse-via-iv-counter-rollover",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-27T14:19:51.233Z",
  "updatedAt": "2026-12-28T14:19:39.320Z",
  "firstSeenAt": "2026-12-28T02:39:05.952Z",
  "week": "2026-W52"
}
---

# NASA CryptoLib through 1\.5\.2 contains a key/nonce reuse vulnerability in Crypto\_increment\(\) that silently resets an overflowing Security \.\.\.

- **ID**: CVE\-2026\-160579
- **危険度**: High（重要） (CVSS 7.4)
- **公開**: 2026-12-27

## 原文

NASA CryptoLib through 1\.5\.2 contains a key/nonce reuse vulnerability in Crypto\_increment\(\) that silently resets an overflowing Security Association IV counter to zero and returns success\. Attackers observing TC, TM or AOS links using short IV fields can exploit AES\-GCM nonce reuse after about 2\^32 frames to recover plaintext relationships and forge authenticated frames\.

## リンク

- [NVD CVE\-2026\-160579](<https://nvd.nist.gov/vuln/detail/CVE-2026-160579>)
- [github\.com](<https://github.com/nasa/CryptoLib/blob/v1.5.2/src/core/crypto.c#L238-L267>)
- [github\.com](<https://github.com/nasa/CryptoLib/blob/v1.5.2/src/core/crypto_tc.c#L606-L624>)
- [github\.com](<https://github.com/nasa/CryptoLib/issues/583>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/nasa-cryptolib-through-1.5.2-aes-gcm-nonce-reuse-via-iv-counter-rollover>)
