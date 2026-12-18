---
{
  "uuid": "9cfb21db-f96f-488d-929c-fbeebc3e02bc",
  "ids": [
    "CVE-2026-86001"
  ],
  "title": "EleSync's web dashboard serves static assets without checking that the resolved file path stays within the assets directory.",
  "summary": "EleSync's web dashboard serves static assets without checking that the resolved file path stays within the assets directory. Starting in version 1.7.4 and up to but not including 1.15.1, an unauthenticated attacker who can reach the dashboard can read files accessible to the dashboard process, including when optional web authentication is enabled. Version 1.15.1 is patched.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-86001",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-86001"
    },
    {
      "kind": "patch",
      "url": "https://github.com/darknodebros/elesync/commit/c36b9b059d4c1a568a323f1eb4a081a4d4c4208d",
      "host": "github.com",
      "label": "修正 (github.com)"
    }
  ],
  "publishedAt": "2026-12-16T17:17:58.863Z",
  "updatedAt": "2026-12-17T17:20:50.520Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# EleSync's web dashboard serves static assets without checking that the resolved file path stays within the assets directory\.

- **ID**: CVE\-2026\-86001
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-16

## 原文

EleSync's web dashboard serves static assets without checking that the resolved file path stays within the assets directory\. Starting in version 1\.7\.4 and up to but not including 1\.15\.1, an unauthenticated attacker who can reach the dashboard can read files accessible to the dashboard process, including when optional web authentication is enabled\. Version 1\.15\.1 is patched\.

## リンク

- [NVD CVE\-2026\-86001](<https://nvd.nist.gov/vuln/detail/CVE-2026-86001>)
- [修正 \(github\.com\)](<https://github.com/darknodebros/elesync/commit/c36b9b059d4c1a568a323f1eb4a081a4d4c4208d>)
