---
{
  "uuid": "6aa711fd-fcc2-4e2c-959f-9c7a6ecd9ed8",
  "ids": [
    "CVE-2026-159568"
  ],
  "title": "Argo CD from 1.2.0 before 3.4.19, 3.5.x before 3.5.13, and 3.6.x before 3.6.7 contains a stored cross-site scripting vulnerability in the...",
  "summary": "Argo CD from 1.2.0 before 3.4.19, 3.5.x before 3.5.13, and 3.6.x before 3.6.7 contains a stored cross-site scripting vulnerability in the unauthenticated /api/badge endpoint, which inserts Application health status, sync status, and revision fields into the badge SVG without escaping. A user permitted to create Applications can plant script markup in these fields that executes on the Argo CD origin with the session of any logged-in user who opens the badge URL.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.7,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:C/C:H/I:H/A:N",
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
      "url": "https://github.com/argoproj/argo-cd/security/advisories/GHSA-88wr-8qw5-5gwv",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159568",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-159568"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/argo-cd-1.2.0-before-3.4.19-3.5.0-before-3.5.13-and-3.6.0-before-3.6.7-stored-xss-via-api-badge",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-24T21:18:06.773Z",
  "updatedAt": "2026-12-24T21:18:06.773Z",
  "firstSeenAt": "2026-12-25T02:53:11.845Z",
  "week": "2026-W52"
}
---

# Argo CD from 1\.2\.0 before 3\.4\.19, 3\.5\.x before 3\.5\.13, and 3\.6\.x before 3\.6\.7 contains a stored cross\-site scripting vulnerability in the\.\.\.

- **ID**: CVE\-2026\-159568
- **危険度**: High（重要） (CVSS 8.7)
- **公開**: 2026-12-24

## 原文

Argo CD from 1\.2\.0 before 3\.4\.19, 3\.5\.x before 3\.5\.13, and 3\.6\.x before 3\.6\.7 contains a stored cross\-site scripting vulnerability in the unauthenticated /api/badge endpoint, which inserts Application health status, sync status, and revision fields into the badge SVG without escaping\. A user permitted to create Applications can plant script markup in these fields that executes on the Argo CD origin with the session of any logged\-in user who opens the badge URL\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/argoproj/argo-cd/security/advisories/GHSA-88wr-8qw5-5gwv>)
- [NVD CVE\-2026\-159568](<https://nvd.nist.gov/vuln/detail/CVE-2026-159568>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/argo-cd-1.2.0-before-3.4.19-3.5.0-before-3.5.13-and-3.6.0-before-3.6.7-stored-xss-via-api-badge>)
