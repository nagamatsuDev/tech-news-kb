---
{
  "uuid": "14cbcfb9-e1b7-469b-9ca1-6a9c6dbeeb7f",
  "ids": [
    "CVE-2026-120105"
  ],
  "title": "Improper neutralization of special characters in the content search query builder (ESContentletAPIImpl permission filtering) in dotCMS th...",
  "summary": "Improper neutralization of special characters in the content search query builder (ESContentletAPIImpl permission filtering) in dotCMS through 26.10.29-01 allows a caller to craft a Lucene query that turns the permission clause dotCMS appends to every non-administrator search into an optional clause. Search paths that rely on that clause can then return live content the caller has no READ permission on, including content restricted to specific roles. The content search APIs accept anonymous callers under the default CONTENT_APIS_ALLOW_ANONYMOUS=READ setting, and non-administrator back-end users are affected the same way. Fixed in 26.11.02-01 and later: the caller's query is now normalized before any permission clause is appended.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.7,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120105",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-120105"
    },
    {
      "kind": "reference",
      "url": "https://dev.dotcms.com/docs/manage/access-and-security/security-and-privacy/known-security-issues?issueNumber=SI-123",
      "host": "dev.dotcms.com",
      "label": "dev.dotcms.com"
    }
  ],
  "publishedAt": "2026-12-04T20:19:16.953Z",
  "updatedAt": "2026-12-07T16:10:42.613Z",
  "firstSeenAt": "2026-12-05T04:03:33.177Z",
  "week": "2026-W49"
}
---

# Improper neutralization of special characters in the content search query builder \(ESContentletAPIImpl permission filtering\) in dotCMS th\.\.\.

- **ID**: CVE\-2026\-120105
- **危険度**: High（重要） (CVSS 8.7)
- **公開**: 2026-12-04

## 原文

Improper neutralization of special characters in the content search query builder \(ESContentletAPIImpl permission filtering\) in dotCMS through 26\.10\.29\-01 allows a caller to craft a Lucene query that turns the permission clause dotCMS appends to every non\-administrator search into an optional clause\. Search paths that rely on that clause can then return live content the caller has no READ permission on, including content restricted to specific roles\. The content search APIs accept anonymous callers under the default CONTENT\_APIS\_ALLOW\_ANONYMOUS\=READ setting, and non\-administrator back\-end users are affected the same way\. Fixed in 26\.11\.02\-01 and later\: the caller's query is now normalized before any permission clause is appended\.

## リンク

- [NVD CVE\-2026\-120105](<https://nvd.nist.gov/vuln/detail/CVE-2026-120105>)
- [dev\.dotcms\.com](<https://dev.dotcms.com/docs/manage/access-and-security/security-and-privacy/known-security-issues?issueNumber=SI-123>)
