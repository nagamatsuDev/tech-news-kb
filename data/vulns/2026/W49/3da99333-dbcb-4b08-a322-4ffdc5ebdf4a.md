---
{
  "uuid": "3da99333-dbcb-4b08-a322-4ffdc5ebdf4a",
  "ids": [
    "CVE-2026-139856"
  ],
  "title": "A security vulnerability has been detected in Dromara Jpom up to 2.11.13.",
  "summary": "A security vulnerability has been detected in Dromara Jpom up to 2.11.13. Impacted is the function listPage of the file BaseDbService.java. The manipulation of the argument order_field leads to sql injection. The attack may be initiated remotely. The exploit has been disclosed publicly and may be used. Upgrading to version 2.11.14 is recommended to address this issue. The identifier of the patch is 7800cff9c2b988423f48037aaf65996504e86791. It is recommended to upgrade the affected component.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L",
  "os": [],
  "languages": [
    "Java/Kotlin"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139856",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-139856"
    },
    {
      "kind": "patch",
      "url": "https://github.com/dromara/Jpom/commit/7800cff9c2b988423f48037aaf65996504e86791",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/dromara/Jpom/",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/dromara/Jpom/releases/tag/v2.11.14",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-139856",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1082221",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/445704",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-11-30T21:17:30.590Z",
  "updatedAt": "2026-11-30T21:17:30.743Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# A security vulnerability has been detected in Dromara Jpom up to 2\.11\.13\.

- **ID**: CVE\-2026\-139856
- **危険度**: High（重要） (CVSS 7.3)
- **言語**: Java/Kotlin
- **公開**: 2026-11-30

## 原文

A security vulnerability has been detected in Dromara Jpom up to 2\.11\.13\. Impacted is the function listPage of the file BaseDbService\.java\. The manipulation of the argument order\_field leads to sql injection\. The attack may be initiated remotely\. The exploit has been disclosed publicly and may be used\. Upgrading to version 2\.11\.14 is recommended to address this issue\. The identifier of the patch is 7800cff9c2b988423f48037aaf65996504e86791\. It is recommended to upgrade the affected component\.

## リンク

- [NVD CVE\-2026\-139856](<https://nvd.nist.gov/vuln/detail/CVE-2026-139856>)
- [修正 \(github\.com\)](<https://github.com/dromara/Jpom/commit/7800cff9c2b988423f48037aaf65996504e86791>)
- [github\.com](<https://github.com/dromara/Jpom/>)
- [github\.com](<https://github.com/dromara/Jpom/releases/tag/v2.11.14>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-139856>)
- [vuldb\.com](<https://vuldb.com/submit/1082221>)
- [vuldb\.com](<https://vuldb.com/vuln/445704>)
