---
{
  "uuid": "55002ac4-cdaa-4f26-bbf1-fbb7cbab006b",
  "ids": [
    "CVE-2026-147276"
  ],
  "title": "ProcessWire 3.0.166 before 3.0.260 contains an incorrect authorization vulnerability that allows requesters who can view a page to downlo...",
  "summary": "ProcessWire 3.0.166 before 3.0.260 contains an incorrect authorization vulnerability that allows requesters who can view a page to download restricted image derivatives by bypassing field-level checks. Attackers can request known or guessed filenames of existing resize variations or WebP copies, which PagePermissions::fileViewable() skips, exposing images from fields denying them access.",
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
      "kind": "vendor",
      "url": "https://github.com/processwire/processwire/security/advisories/GHSA-gc98-rjf7-xvhx",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147276",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-147276"
    },
    {
      "kind": "patch",
      "url": "https://github.com/processwire/processwire/commit/fb163ab99b5762769e5105e73622eba6af29f3dc",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/processwire/processwire/blob/ed19baf6833a16e8612ee6f5eccb17f018ab2e35/wire/modules/PagePermissions.module#L581-L599",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/processwire-3.0.166-before-3.0.260-incorrect-authorization-in-secure-pagefile-serving",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-08T15:17:59.293Z",
  "updatedAt": "2026-12-08T17:17:32.387Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W50"
}
---

# ProcessWire 3\.0\.166 before 3\.0\.260 contains an incorrect authorization vulnerability that allows requesters who can view a page to downlo\.\.\.

- **ID**: CVE\-2026\-147276
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-08

## 原文

ProcessWire 3\.0\.166 before 3\.0\.260 contains an incorrect authorization vulnerability that allows requesters who can view a page to download restricted image derivatives by bypassing field\-level checks\. Attackers can request known or guessed filenames of existing resize variations or WebP copies, which PagePermissions\:\:fileViewable\(\) skips, exposing images from fields denying them access\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/processwire/processwire/security/advisories/GHSA-gc98-rjf7-xvhx>)
- [NVD CVE\-2026\-147276](<https://nvd.nist.gov/vuln/detail/CVE-2026-147276>)
- [修正 \(github\.com\)](<https://github.com/processwire/processwire/commit/fb163ab99b5762769e5105e73622eba6af29f3dc>)
- [github\.com](<https://github.com/processwire/processwire/blob/ed19baf6833a16e8612ee6f5eccb17f018ab2e35/wire/modules/PagePermissions.module#L581-L599>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/processwire-3.0.166-before-3.0.260-incorrect-authorization-in-secure-pagefile-serving>)
