---
{
  "uuid": "dbb4c8f7-66b8-4328-bdd1-fedbb1bfe680",
  "ids": [
    "CVE-2026-144969"
  ],
  "title": "ZITADEL 4.0.0 before 4.20.8 contains an account takeover vulnerability in Login V2 that allows unauthenticated attackers to hijack extern...",
  "summary": "ZITADEL 4.0.0 before 4.20.8 contains an account takeover vulnerability in Login V2 that allows unauthenticated attackers to hijack external IdP sign-ins by spoofing public host headers. Attackers send victims an IdP authorization link built with a spoofed x-forwarded-host header, capturing the intent ID and token to obtain sessions as victims, including administrators.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N",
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
      "url": "https://github.com/zitadel/zitadel/security/advisories/GHSA-8cr2-7rvm-hxq5",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144969",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-144969"
    },
    {
      "kind": "patch",
      "url": "https://github.com/zitadel/zitadel/commit/847de13b11f45e609ff6fd6da77461ba5d0fd48a",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/zitadel/zitadel/commit/a51161a4b84ee8d1522c6ea334504148cf9fd93d",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/zitadel/zitadel/blob/v4.20.7/apps/login/src/lib/actions/idp.ts#L86-L97",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/zitadel/zitadel/blob/v4.20.7/apps/login/src/lib/server/zitadel.ts#L938-L950",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/zitadel/zitadel/releases/tag/v4.20.8",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/zitadel-4.0.0-before-4.20.8-account-takeover-via-login-v2-idp-host-header",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-04T15:17:37.280Z",
  "updatedAt": "2026-12-07T17:17:47.710Z",
  "firstSeenAt": "2026-12-05T04:03:33.177Z",
  "week": "2026-W49"
}
---

# ZITADEL 4\.0\.0 before 4\.20\.8 contains an account takeover vulnerability in Login V2 that allows unauthenticated attackers to hijack extern\.\.\.

- **ID**: CVE\-2026\-144969
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-04

## 原文

ZITADEL 4\.0\.0 before 4\.20\.8 contains an account takeover vulnerability in Login V2 that allows unauthenticated attackers to hijack external IdP sign\-ins by spoofing public host headers\. Attackers send victims an IdP authorization link built with a spoofed x\-forwarded\-host header, capturing the intent ID and token to obtain sessions as victims, including administrators\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/zitadel/zitadel/security/advisories/GHSA-8cr2-7rvm-hxq5>)
- [NVD CVE\-2026\-144969](<https://nvd.nist.gov/vuln/detail/CVE-2026-144969>)
- [修正 \(github\.com\)](<https://github.com/zitadel/zitadel/commit/847de13b11f45e609ff6fd6da77461ba5d0fd48a>)
- [修正 \(github\.com\)](<https://github.com/zitadel/zitadel/commit/a51161a4b84ee8d1522c6ea334504148cf9fd93d>)
- [github\.com](<https://github.com/zitadel/zitadel/blob/v4.20.7/apps/login/src/lib/actions/idp.ts#L86-L97>)
- [github\.com](<https://github.com/zitadel/zitadel/blob/v4.20.7/apps/login/src/lib/server/zitadel.ts#L938-L950>)
- [github\.com](<https://github.com/zitadel/zitadel/releases/tag/v4.20.8>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/zitadel-4.0.0-before-4.20.8-account-takeover-via-login-v2-idp-host-header>)
