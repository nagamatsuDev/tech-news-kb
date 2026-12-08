---
{
  "uuid": "82ccf823-edbc-45a0-ada9-c07998fcaf0b",
  "ids": [
    "CVE-2026-145801"
  ],
  "title": "gensio 2.1.2 through 2.8.15 and 3.0.0 before 3.0.5 contains an integer underflow vulnerability in lib/gensio_mux.c that allows remote pee...",
  "summary": "gensio 2.1.2 through 2.8.15 and 3.0.0 before 3.0.5 contains an integer underflow vulnerability in lib/gensio_mux.c that allows remote peers to read heap memory by closing a mux channel mid-write. Attackers can stall reading until a message is in flight then send MUX_CLOSE_CHANNEL, receiving up to 64 KB of heap memory before an assertion crash.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.2,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:H",
  "os": [],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/cminyard/gensio/security/advisories/GHSA-wj9x-vf3p-jwx4",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145801",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-145801"
    },
    {
      "kind": "patch",
      "url": "https://github.com/cminyard/gensio/commit/fb51d16b01210f25e69324b58562deb0b306b2c4",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/cminyard/gensio/blob/v3.0.4/lib/gensio_mux.c#L2449-L2464",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/cminyard/gensio/releases/tag/v3.0.5",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/gensio-2.1.2-through-2.8.15-and-3.0.0-before-3.0.5-heap-memory-disclosure-via-mux",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-06T15:16:45.507Z",
  "updatedAt": "2026-12-07T19:17:39.397Z",
  "firstSeenAt": "2026-12-07T03:58:58.668Z",
  "week": "2026-W50"
}
---

# gensio 2\.1\.2 through 2\.8\.15 and 3\.0\.0 before 3\.0\.5 contains an integer underflow vulnerability in lib/gensio\_mux\.c that allows remote pee\.\.\.

- **ID**: CVE\-2026\-145801
- **危険度**: High（重要） (CVSS 8.2)
- **公開**: 2026-12-06

## 原文

gensio 2\.1\.2 through 2\.8\.15 and 3\.0\.0 before 3\.0\.5 contains an integer underflow vulnerability in lib/gensio\_mux\.c that allows remote peers to read heap memory by closing a mux channel mid\-write\. Attackers can stall reading until a message is in flight then send MUX\_CLOSE\_CHANNEL, receiving up to 64 KB of heap memory before an assertion crash\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/cminyard/gensio/security/advisories/GHSA-wj9x-vf3p-jwx4>)
- [NVD CVE\-2026\-145801](<https://nvd.nist.gov/vuln/detail/CVE-2026-145801>)
- [修正 \(github\.com\)](<https://github.com/cminyard/gensio/commit/fb51d16b01210f25e69324b58562deb0b306b2c4>)
- [github\.com](<https://github.com/cminyard/gensio/blob/v3.0.4/lib/gensio_mux.c#L2449-L2464>)
- [github\.com](<https://github.com/cminyard/gensio/releases/tag/v3.0.5>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/gensio-2.1.2-through-2.8.15-and-3.0.0-before-3.0.5-heap-memory-disclosure-via-mux>)
