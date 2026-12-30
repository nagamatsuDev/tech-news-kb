---
{
  "uuid": "d65cab38-a65e-4ddd-8ede-d8c882aa331a",
  "ids": [
    "CVE-2026-161565"
  ],
  "title": "OCELOT through 26.6.1 contains an unsafe deserialization vulnerability in read_field_file() in ocelot/optics/wave.py that loads radiation...",
  "summary": "OCELOT through 26.6.1 contains an unsafe deserialization vulnerability in read_field_file() in ocelot/optics/wave.py that loads radiation field archives with allow_pickle=True. Attackers can supply a crafted .npz field file containing pickled object arrays to execute code when a user loads it.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.8,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161565",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-161565"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ocelot-collab/ocelot/blob/v26.06.1/ocelot/optics/wave.py#L4014-L4038",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ocelot-collab/ocelot/issues/330",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/ocelot-through-26.6.1-unsafe-deserialization-via-read-field-file-npz-files",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-29T12:19:29.003Z",
  "updatedAt": "2026-12-29T17:19:36.860Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# OCELOT through 26\.6\.1 contains an unsafe deserialization vulnerability in read\_field\_file\(\) in ocelot/optics/wave\.py that loads radiation\.\.\.

- **ID**: CVE\-2026\-161565
- **危険度**: High（重要） (CVSS 7.8)
- **公開**: 2026-12-29

## 原文

OCELOT through 26\.6\.1 contains an unsafe deserialization vulnerability in read\_field\_file\(\) in ocelot/optics/wave\.py that loads radiation field archives with allow\_pickle\=True\. Attackers can supply a crafted \.npz field file containing pickled object arrays to execute code when a user loads it\.

## リンク

- [NVD CVE\-2026\-161565](<https://nvd.nist.gov/vuln/detail/CVE-2026-161565>)
- [github\.com](<https://github.com/ocelot-collab/ocelot/blob/v26.06.1/ocelot/optics/wave.py#L4014-L4038>)
- [github\.com](<https://github.com/ocelot-collab/ocelot/issues/330>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/ocelot-through-26.6.1-unsafe-deserialization-via-read-field-file-npz-files>)
