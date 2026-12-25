---
{
  "uuid": "07d23600-fa5f-44bf-afe4-da787fcdc7ae",
  "ids": [
    "CVE-2026-159421"
  ],
  "title": "Convex Auth 0.0.25 before 0.0.98 contains an improper restriction of excessive authentication attempts in verifyCodeAndSignInImpl() and v...",
  "summary": "Convex Auth 0.0.25 before 0.0.98 contains an improper restriction of excessive authentication attempts in verifyCodeAndSignInImpl() and verifyCodeOnly() that allows unauthenticated attackers to bypass sign-in rate limits. Attackers can submit sign-in requests carrying only a code param to brute-force short OTP, email verification, or password reset codes and sign in as the matched user.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.4,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N",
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
      "url": "https://github.com/convex/convex-auth/security/advisories/GHSA-hmvv-g278-4x95",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159421",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-159421"
    },
    {
      "kind": "patch",
      "url": "https://github.com/convex/convex-auth/commit/5a14a6df2ef68bf6eead2a00d1df76c957af13ad",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/convex/convex-auth/blob/v0.0.96/src/server/implementation/mutations/verifyCodeAndSignIn.ts#L119-L144",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/convex/convex-auth/blob/v0.0.96/src/server/implementation/mutations/verifyCodeAndSignIn.ts#L41-L53",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/convex-auth-0.0.25-before-0.0.98-account-takeover-via-verification-code-brute-force",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-24T14:19:36.853Z",
  "updatedAt": "2026-12-24T14:19:36.853Z",
  "firstSeenAt": "2026-12-25T02:53:11.845Z",
  "week": "2026-W52"
}
---

# Convex Auth 0\.0\.25 before 0\.0\.98 contains an improper restriction of excessive authentication attempts in verifyCodeAndSignInImpl\(\) and v\.\.\.

- **ID**: CVE\-2026\-159421
- **危険度**: High（重要） (CVSS 7.4)
- **公開**: 2026-12-24

## 原文

Convex Auth 0\.0\.25 before 0\.0\.98 contains an improper restriction of excessive authentication attempts in verifyCodeAndSignInImpl\(\) and verifyCodeOnly\(\) that allows unauthenticated attackers to bypass sign\-in rate limits\. Attackers can submit sign\-in requests carrying only a code param to brute\-force short OTP, email verification, or password reset codes and sign in as the matched user\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/convex/convex-auth/security/advisories/GHSA-hmvv-g278-4x95>)
- [NVD CVE\-2026\-159421](<https://nvd.nist.gov/vuln/detail/CVE-2026-159421>)
- [修正 \(github\.com\)](<https://github.com/convex/convex-auth/commit/5a14a6df2ef68bf6eead2a00d1df76c957af13ad>)
- [github\.com](<https://github.com/convex/convex-auth/blob/v0.0.96/src/server/implementation/mutations/verifyCodeAndSignIn.ts#L119-L144>)
- [github\.com](<https://github.com/convex/convex-auth/blob/v0.0.96/src/server/implementation/mutations/verifyCodeAndSignIn.ts#L41-L53>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/convex-auth-0.0.25-before-0.0.98-account-takeover-via-verification-code-brute-force>)
