---
{
  "uuid": "eab340a9-ffdb-457f-b233-c53caadca8d3",
  "ids": [
    "CVE-2026-156529"
  ],
  "title": "OpenPanel before 3.38.1 contains an authorization bypass in the enforceAccess tRPC middleware because SuperJSON deserialization lets a __...",
  "summary": "OpenPanel before 3.38.1 contains an authorization bypass in the enforceAccess tRPC middleware because SuperJSON deserialization lets a __proto__ key set projectId or organizationId on the input object's prototype. Authenticated users can send crafted input to procedures like dashboard.list or notification.list to read other projects' and organizations' dashboards, reports, notification history with customer data, and share link ids, and to perform limited actions such as creating conversations in other projects.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:L/A:N",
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
      "url": "https://github.com/Openpanel-dev/openpanel/security/advisories/GHSA-w2jf-h495-6xwp",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-156529",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-156529"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/openpanel-before-3.38.1-authorization-bypass-via-proto-in-trpc-middleware",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-21T15:38:29.073Z",
  "updatedAt": "2026-12-21T18:20:16.160Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# OpenPanel before 3\.38\.1 contains an authorization bypass in the enforceAccess tRPC middleware because SuperJSON deserialization lets a \_\_\.\.\.

- **ID**: CVE\-2026\-156529
- **危険度**: High（重要） (CVSS 7.1)
- **公開**: 2026-12-21

## 原文

OpenPanel before 3\.38\.1 contains an authorization bypass in the enforceAccess tRPC middleware because SuperJSON deserialization lets a \_\_proto\_\_ key set projectId or organizationId on the input object's prototype\. Authenticated users can send crafted input to procedures like dashboard\.list or notification\.list to read other projects' and organizations' dashboards, reports, notification history with customer data, and share link ids, and to perform limited actions such as creating conversations in other projects\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/Openpanel-dev/openpanel/security/advisories/GHSA-w2jf-h495-6xwp>)
- [NVD CVE\-2026\-156529](<https://nvd.nist.gov/vuln/detail/CVE-2026-156529>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/openpanel-before-3.38.1-authorization-bypass-via-proto-in-trpc-middleware>)
