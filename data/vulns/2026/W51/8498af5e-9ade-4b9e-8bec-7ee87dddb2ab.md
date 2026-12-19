---
{
  "uuid": "8498af5e-9ade-4b9e-8bec-7ee87dddb2ab",
  "ids": [
    "CVE-2026-155626"
  ],
  "title": "GoTrue through 1.0.1 contains an account pre-hijacking vulnerability in internalExternalProviderCallback that confirms unconfirmed accoun...",
  "summary": "GoTrue through 1.0.1 contains an account pre-hijacking vulnerability in internalExternalProviderCallback that confirms unconfirmed accounts on external provider login without clearing the existing encrypted_password. Unauthenticated attackers can register a victim's email via POST /signup with their own password, then log in with grant_type=password after the victim signs in through OAuth or SAML to obtain the victim's tokens.",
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
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-155626",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-155626"
    },
    {
      "kind": "reference",
      "url": "https://github.com/netlify/gotrue/blob/v1.0.1/api/external.go#L166-L187",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/gotrue-through-1.0.1-account-pre-hijacking-via-external-provider-login",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-18T13:18:01.027Z",
  "updatedAt": "2026-12-18T16:22:28.447Z",
  "firstSeenAt": "2026-12-19T01:52:55.936Z",
  "week": "2026-W51"
}
---

# GoTrue through 1\.0\.1 contains an account pre\-hijacking vulnerability in internalExternalProviderCallback that confirms unconfirmed accoun\.\.\.

- **ID**: CVE\-2026\-155626
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-18

## 原文

GoTrue through 1\.0\.1 contains an account pre\-hijacking vulnerability in internalExternalProviderCallback that confirms unconfirmed accounts on external provider login without clearing the existing encrypted\_password\. Unauthenticated attackers can register a victim's email via POST /signup with their own password, then log in with grant\_type\=password after the victim signs in through OAuth or SAML to obtain the victim's tokens\.

## リンク

- [NVD CVE\-2026\-155626](<https://nvd.nist.gov/vuln/detail/CVE-2026-155626>)
- [github\.com](<https://github.com/netlify/gotrue/blob/v1.0.1/api/external.go#L166-L187>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/gotrue-through-1.0.1-account-pre-hijacking-via-external-provider-login>)
