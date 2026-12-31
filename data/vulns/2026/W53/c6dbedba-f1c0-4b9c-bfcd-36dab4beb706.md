---
{
  "uuid": "c6dbedba-f1c0-4b9c-bfcd-36dab4beb706",
  "ids": [
    "CVE-2026-82030"
  ],
  "title": "Invoice Ninja through 5.14.3 contains a two-factor authentication bypass vulnerability in the OAuth login endpoint POST /api/v1/oauth_login.",
  "summary": "Invoice Ninja through 5.14.3 contains a two-factor authentication bypass vulnerability in the OAuth login endpoint POST /api/v1/oauth_login. The password login calls verifyTwoFactor() before returning an API token, but the Google, Microsoft, and Apple sign-in paths in existingOauthUser(), handleGoogleOauth(), and loginOrCreateFromSocialite() log the user in and return an API token without checking whether the account has two-factor authentication enabled. Attackers who obtain a valid sign-in token for the victim's linked Google, Microsoft, or Apple identity can log in without the one-time password and gain full access to the victim's Invoice Ninja account.",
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
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-82030",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-82030"
    },
    {
      "kind": "reference",
      "url": "https://gist.github.com/mtholmquist/d1d92cf9a8de21fc960b0e0d3ed35e76",
      "host": "gist.github.com",
      "label": "gist.github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/invoiceninja/invoiceninja",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/invoice-ninja-through-5.14.3-two-factor-authentication-bypass-via-oauth-login",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-30T18:19:44.377Z",
  "updatedAt": "2026-12-30T18:19:44.377Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# Invoice Ninja through 5\.14\.3 contains a two\-factor authentication bypass vulnerability in the OAuth login endpoint POST /api/v1/oauth\_login\.

- **ID**: CVE\-2026\-82030
- **危険度**: High（重要） (CVSS 7.4)
- **公開**: 2026-12-30

## 原文

Invoice Ninja through 5\.14\.3 contains a two\-factor authentication bypass vulnerability in the OAuth login endpoint POST /api/v1/oauth\_login\. The password login calls verifyTwoFactor\(\) before returning an API token, but the Google, Microsoft, and Apple sign\-in paths in existingOauthUser\(\), handleGoogleOauth\(\), and loginOrCreateFromSocialite\(\) log the user in and return an API token without checking whether the account has two\-factor authentication enabled\. Attackers who obtain a valid sign\-in token for the victim's linked Google, Microsoft, or Apple identity can log in without the one\-time password and gain full access to the victim's Invoice Ninja account\.

## リンク

- [NVD CVE\-2026\-82030](<https://nvd.nist.gov/vuln/detail/CVE-2026-82030>)
- [gist\.github\.com](<https://gist.github.com/mtholmquist/d1d92cf9a8de21fc960b0e0d3ed35e76>)
- [github\.com](<https://github.com/invoiceninja/invoiceninja>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/invoice-ninja-through-5.14.3-two-factor-authentication-bypass-via-oauth-login>)
