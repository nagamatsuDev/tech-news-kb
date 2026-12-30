---
{
  "uuid": "defc7bbc-b3d3-4de4-aa7f-df42c98a6ca3",
  "ids": [
    "CVE-2026-160075"
  ],
  "title": "A vulnerability was detected in ThinkCMF up to 8.0.1.",
  "summary": "A vulnerability was detected in ThinkCMF up to 8.0.1. Affected by this vulnerability is the function userInfo of the file cmf-api/src/user/controller/ProfileController.php of the component cmf-api User REST API. Performing a manipulation of the argument __TABLE__.user_type results in incorrect authorization. The attack may be initiated remotely. The exploit is now public and may be used. The vendor was contacted early about this disclosure but did not respond in any way.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160075",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160075"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-160075",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1123022",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/465334",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/465334/cti",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-12-26T11:17:27.343Z",
  "updatedAt": "2026-12-29T17:19:18.987Z",
  "firstSeenAt": "2026-12-27T02:13:43.985Z",
  "week": "2026-W52"
}
---

# A vulnerability was detected in ThinkCMF up to 8\.0\.1\.

- **ID**: CVE\-2026\-160075
- **危険度**: High（重要） (CVSS 7.3)
- **言語**: PHP
- **公開**: 2026-12-26

## 原文

A vulnerability was detected in ThinkCMF up to 8\.0\.1\. Affected by this vulnerability is the function userInfo of the file cmf\-api/src/user/controller/ProfileController\.php of the component cmf\-api User REST API\. Performing a manipulation of the argument \_\_TABLE\_\_\.user\_type results in incorrect authorization\. The attack may be initiated remotely\. The exploit is now public and may be used\. The vendor was contacted early about this disclosure but did not respond in any way\.

## リンク

- [NVD CVE\-2026\-160075](<https://nvd.nist.gov/vuln/detail/CVE-2026-160075>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-160075>)
- [vuldb\.com](<https://vuldb.com/submit/1123022>)
- [vuldb\.com](<https://vuldb.com/vuln/465334>)
- [vuldb\.com](<https://vuldb.com/vuln/465334/cti>)
