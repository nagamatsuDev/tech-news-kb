---
{
  "uuid": "f31ed0a2-6f1e-4e8e-bb9d-cbef1ae2ea1b",
  "ids": [
    "CVE-2026-158315"
  ],
  "title": "Cube is a semantic layer for building data applications.",
  "summary": "Cube is a semantic layer for building data applications. The legacy SQL planner in versions prior to 1.4.5, 1.6.73, and 1.7.24 does not adequately validate query time-zone values before using them to generate SQL. An authenticated user can alter the generated SQL, potentially reading unauthorized data or disrupting service, depending on the data source and its permissions. Tesseract is not affected by this flaw. Version 1.4.5, 1.6.73, and 1.7.24 contain a fix.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:H",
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
      "url": "https://github.com/cube-js/cube/security/advisories/GHSA-cfx6-94gc-h774",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-158315",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-158315"
    },
    {
      "kind": "patch",
      "url": "https://github.com/cube-js/cube/pull/11575",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/cube-js/cube/blob/v1.4.5/CHANGELOG.md",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/cube-js/cube/blob/v1.6.73/CHANGELOG.md",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/cube-js/cube/blob/v1.7.24/CHANGELOG.md",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-23T00:19:03.290Z",
  "updatedAt": "2026-12-23T15:20:21.210Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# Cube is a semantic layer for building data applications\.

- **ID**: CVE\-2026\-158315
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-23

## 原文

Cube is a semantic layer for building data applications\. The legacy SQL planner in versions prior to 1\.4\.5, 1\.6\.73, and 1\.7\.24 does not adequately validate query time\-zone values before using them to generate SQL\. An authenticated user can alter the generated SQL, potentially reading unauthorized data or disrupting service, depending on the data source and its permissions\. Tesseract is not affected by this flaw\. Version 1\.4\.5, 1\.6\.73, and 1\.7\.24 contain a fix\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/cube-js/cube/security/advisories/GHSA-cfx6-94gc-h774>)
- [NVD CVE\-2026\-158315](<https://nvd.nist.gov/vuln/detail/CVE-2026-158315>)
- [修正 \(github\.com\)](<https://github.com/cube-js/cube/pull/11575>)
- [github\.com](<https://github.com/cube-js/cube/blob/v1.4.5/CHANGELOG.md>)
- [github\.com](<https://github.com/cube-js/cube/blob/v1.6.73/CHANGELOG.md>)
- [github\.com](<https://github.com/cube-js/cube/blob/v1.7.24/CHANGELOG.md>)
