---
{
  "uuid": "ac68f3ca-1469-4e0d-be93-fdfd266fface",
  "ids": [
    "CVE-2026-148901"
  ],
  "title": "OpenEMR before 8.6.0 contains a missing authorization vulnerability in the Standard REST Document API that allows authenticated API clien...",
  "summary": "OpenEMR before 8.6.0 contains a missing authorization vulnerability in the Standard REST Document API that allows authenticated API clients to bypass patient squad restrictions. Attackers holding a bearer token with patients/docs access can list, upload, or download documents via the patient document endpoints to expose clinical files and inject records into restricted charts.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N",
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
      "url": "https://github.com/openemr/openemr/security/advisories/GHSA-ghg7-6gvw-6jcx",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-148901",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-148901"
    },
    {
      "kind": "reference",
      "url": "https://github.com/openemr/openemr/releases/tag/v8_6_0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/openemr-before-8.6.0-missing-authorization-in-standard-rest-document-api",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-09T20:24:40.080Z",
  "updatedAt": "2026-12-09T20:24:40.270Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# OpenEMR before 8\.6\.0 contains a missing authorization vulnerability in the Standard REST Document API that allows authenticated API clien\.\.\.

- **ID**: CVE\-2026\-148901
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-09

## 原文

OpenEMR before 8\.6\.0 contains a missing authorization vulnerability in the Standard REST Document API that allows authenticated API clients to bypass patient squad restrictions\. Attackers holding a bearer token with patients/docs access can list, upload, or download documents via the patient document endpoints to expose clinical files and inject records into restricted charts\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/openemr/openemr/security/advisories/GHSA-ghg7-6gvw-6jcx>)
- [NVD CVE\-2026\-148901](<https://nvd.nist.gov/vuln/detail/CVE-2026-148901>)
- [github\.com](<https://github.com/openemr/openemr/releases/tag/v8_6_0>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/openemr-before-8.6.0-missing-authorization-in-standard-rest-document-api>)
