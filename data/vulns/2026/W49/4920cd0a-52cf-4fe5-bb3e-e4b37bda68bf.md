---
{
  "uuid": "4920cd0a-52cf-4fe5-bb3e-e4b37bda68bf",
  "ids": [
    "CVE-2026-145038"
  ],
  "title": "SiYuan 3.8.8-alpha.4 before 3.8.11 contains a stored cross-site scripting vulnerability because the unused asset cleanup dialog for encry...",
  "summary": "SiYuan 3.8.8-alpha.4 before 3.8.11 contains a stored cross-site scripting vulnerability because the unused asset cleanup dialog for encrypted notebooks does not treat imported asset names as plain text. Attackers can supply a notebook archive with crafted asset names that execute script in the SiYuan interface when a victim imports it and opens the cleanup dialog, putting desktop files at risk.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:C/C:H/I:H/A:H",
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
      "url": "https://github.com/siyuan-note/siyuan/security/advisories/GHSA-78xr-q649-34c6",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145038",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-145038"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/siyuan-3.8.8-alpha.4-before-3.8.11-stored-xss-via-encrypted-notebook-asset-cleanup",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-04T17:19:28.890Z",
  "updatedAt": "2026-12-04T17:19:29.090Z",
  "firstSeenAt": "2026-12-05T04:03:33.177Z",
  "week": "2026-W49"
}
---

# SiYuan 3\.8\.8\-alpha\.4 before 3\.8\.11 contains a stored cross\-site scripting vulnerability because the unused asset cleanup dialog for encry\.\.\.

- **ID**: CVE\-2026\-145038
- **危険度**: High（重要） (CVSS 8.3)
- **公開**: 2026-12-04

## 原文

SiYuan 3\.8\.8\-alpha\.4 before 3\.8\.11 contains a stored cross\-site scripting vulnerability because the unused asset cleanup dialog for encrypted notebooks does not treat imported asset names as plain text\. Attackers can supply a notebook archive with crafted asset names that execute script in the SiYuan interface when a victim imports it and opens the cleanup dialog, putting desktop files at risk\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/siyuan-note/siyuan/security/advisories/GHSA-78xr-q649-34c6>)
- [NVD CVE\-2026\-145038](<https://nvd.nist.gov/vuln/detail/CVE-2026-145038>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/siyuan-3.8.8-alpha.4-before-3.8.11-stored-xss-via-encrypted-notebook-asset-cleanup>)
