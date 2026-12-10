---
{
  "uuid": "f2ba3cc0-8db0-4a8f-a347-3ed3bf9bfa82",
  "ids": [
    "CVE-2026-130175"
  ],
  "title": "Snipe-IT is an IT asset/license management system.",
  "summary": "Snipe-IT is an IT asset/license management system. From 8.7.0 until 8.8.0, strict FMCS deployments with null_company_is_floater set to false allowed an authenticated actor with no company_user memberships to pass Company::isCurrentUserHasAccess() for another company's resources. An actor with the routine granular permissions needed for the report actions could then use ReportsController::currentUserCanAccessAcceptance(), allowing DELETE /reports/unaccepted_assets/{id}/delete to soft-delete another company's pending checkout acceptance and POST /reports/unaccepted_assets/sent_reminder to trigger reminder emails for another company's users. Lists remained company-scoped, so the unauthorized actions could occur without the target acceptance appearing in the normal user interface. This issue is fixed in version 8.8.0.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:N/I:H/A:L",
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
      "url": "https://github.com/grokability/snipe-it/security/advisories/GHSA-8hq6-r8cw-gqwh",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-130175",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-130175"
    },
    {
      "kind": "patch",
      "url": "https://github.com/grokability/snipe-it/commit/397de5a5e884c4d881592af24b2d0ec9a477ee5e",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/grokability/snipe-it/releases/tag/v8.8.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-09T20:23:34.937Z",
  "updatedAt": "2026-12-09T22:17:44.253Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# Snipe\-IT is an IT asset/license management system\.

- **ID**: CVE\-2026\-130175
- **危険度**: High（重要） (CVSS 8.5)
- **公開**: 2026-12-09

## 原文

Snipe\-IT is an IT asset/license management system\. From 8\.7\.0 until 8\.8\.0, strict FMCS deployments with null\_company\_is\_floater set to false allowed an authenticated actor with no company\_user memberships to pass Company\:\:isCurrentUserHasAccess\(\) for another company's resources\. An actor with the routine granular permissions needed for the report actions could then use ReportsController\:\:currentUserCanAccessAcceptance\(\), allowing DELETE /reports/unaccepted\_assets/\{id\}/delete to soft\-delete another company's pending checkout acceptance and POST /reports/unaccepted\_assets/sent\_reminder to trigger reminder emails for another company's users\. Lists remained company\-scoped, so the unauthorized actions could occur without the target acceptance appearing in the normal user interface\. This issue is fixed in version 8\.8\.0\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/grokability/snipe-it/security/advisories/GHSA-8hq6-r8cw-gqwh>)
- [NVD CVE\-2026\-130175](<https://nvd.nist.gov/vuln/detail/CVE-2026-130175>)
- [修正 \(github\.com\)](<https://github.com/grokability/snipe-it/commit/397de5a5e884c4d881592af24b2d0ec9a477ee5e>)
- [github\.com](<https://github.com/grokability/snipe-it/releases/tag/v8.8.0>)
