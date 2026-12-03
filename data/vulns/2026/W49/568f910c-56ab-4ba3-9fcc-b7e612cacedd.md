---
{
  "uuid": "568f910c-56ab-4ba3-9fcc-b7e612cacedd",
  "ids": [
    "CVE-2026-47798"
  ],
  "title": "The eauth token directory was created world-listable (mode 0755).",
  "summary": "The eauth token directory was created world-listable (mode 0755). Each token file is named with the bearer token value, so the directory listing exposes valid tokens. Any local user on the Salt master can enumerate valid eauth tokens and use them to authenticate to the Salt API with the permissions of the token's original owner.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-47798",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-47798"
    },
    {
      "kind": "reference",
      "url": "https://saltproject.io/blog/advisory-3006-31-3007-18-3008-6",
      "host": "saltproject.io",
      "label": "saltproject.io"
    }
  ],
  "publishedAt": "2026-12-03T08:17:38.240Z",
  "updatedAt": "2026-12-03T21:29:51.150Z",
  "firstSeenAt": "2026-12-03T21:58:32.658Z",
  "week": "2026-W49"
}
---

# The eauth token directory was created world\-listable \(mode 0755\)\.

- **ID**: CVE\-2026\-47798
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-03

## 原文

The eauth token directory was created world\-listable \(mode 0755\)\. Each token file is named with the bearer token value, so the directory listing exposes valid tokens\. Any local user on the Salt master can enumerate valid eauth tokens and use them to authenticate to the Salt API with the permissions of the token's original owner\.

## リンク

- [NVD CVE\-2026\-47798](<https://nvd.nist.gov/vuln/detail/CVE-2026-47798>)
- [saltproject\.io](<https://saltproject.io/blog/advisory-3006-31-3007-18-3008-6>)
