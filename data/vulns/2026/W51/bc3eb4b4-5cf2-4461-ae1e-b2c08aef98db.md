---
{
  "uuid": "bc3eb4b4-5cf2-4461-ae1e-b2c08aef98db",
  "ids": [
    "CVE-2026-147604"
  ],
  "title": "Authentication Bypass by Primary Weakness vulnerability in malach-it boruta allows an attacker who obtains an unexchanged OAuth authoriza...",
  "summary": "Authentication Bypass by Primary Weakness vulnerability in malach-it boruta allows an attacker who obtains an unexchanged OAuth authorization code to access protected resources as the resource owner, without the client secret or the PKCE code verifier.\n\nBoruta.Ecto.TokenStore caches authorization codes and access tokens under the same key, which it builds from the token value. On a cache hit, Boruta.Ecto.AccessTokens.get_by/1 and Boruta.Ecto.Codes.get_by/1 return the cached token and do not check its type. The database queries of both functions filter on the type. Boruta.Oauth.Authorization.AccessToken.authorize/1 therefore accepts a cached code as a bearer access token until the code is exchanged or expires. In the other direction, the token endpoint accepts a cached access token as an authorization code when the redirect_uri matches.\n\nThis issue affects boruta: from 1.0.0 before 2.3.9 and from 3.0.0-beta.1 onward.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.6,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://github.com/malach-it/boruta_auth/security/advisories/GHSA-chcp-63fg-cmh2",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147604",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-147604"
    },
    {
      "kind": "patch",
      "url": "https://github.com/malach-it/boruta_auth/commit/3013df2d8693809e4a1f48fd3438dfe3eb91eeac",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/malach-it/boruta_auth/commit/c9887583ed64166e85996153ebf8945342d71e04",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/malach-it/boruta_auth/commit/d510fc218b883cda2018bfd47bc3bbbade3f8e65",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://cna.erlef.org/cves/CVE-2026-147604.html",
      "host": "cna.erlef.org",
      "label": "cna.erlef.org"
    },
    {
      "kind": "reference",
      "url": "https://osv.dev/vulnerability/EEF-CVE-2026-147604",
      "host": "osv.dev",
      "label": "osv.dev"
    }
  ],
  "publishedAt": "2026-12-16T05:18:50.570Z",
  "updatedAt": "2026-12-17T19:18:19.863Z",
  "firstSeenAt": "2026-12-16T10:03:51.754Z",
  "week": "2026-W51"
}
---

# Authentication Bypass by Primary Weakness vulnerability in malach\-it boruta allows an attacker who obtains an unexchanged OAuth authoriza\.\.\.

- **ID**: CVE\-2026\-147604
- **危険度**: High（重要） (CVSS 7.6)
- **公開**: 2026-12-16

## 原文

Authentication Bypass by Primary Weakness vulnerability in malach\-it boruta allows an attacker who obtains an unexchanged OAuth authorization code to access protected resources as the resource owner, without the client secret or the PKCE code verifier\.
  
Boruta\.Ecto\.TokenStore caches authorization codes and access tokens under the same key, which it builds from the token value\. On a cache hit, Boruta\.Ecto\.AccessTokens\.get\_by/1 and Boruta\.Ecto\.Codes\.get\_by/1 return the cached token and do not check its type\. The database queries of both functions filter on the type\. Boruta\.Oauth\.Authorization\.AccessToken\.authorize/1 therefore accepts a cached code as a bearer access token until the code is exchanged or expires\. In the other direction, the token endpoint accepts a cached access token as an authorization code when the redirect\_uri matches\.
  
This issue affects boruta\: from 1\.0\.0 before 2\.3\.9 and from 3\.0\.0\-beta\.1 onward\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/malach-it/boruta_auth/security/advisories/GHSA-chcp-63fg-cmh2>)
- [NVD CVE\-2026\-147604](<https://nvd.nist.gov/vuln/detail/CVE-2026-147604>)
- [修正 \(github\.com\)](<https://github.com/malach-it/boruta_auth/commit/3013df2d8693809e4a1f48fd3438dfe3eb91eeac>)
- [修正 \(github\.com\)](<https://github.com/malach-it/boruta_auth/commit/c9887583ed64166e85996153ebf8945342d71e04>)
- [修正 \(github\.com\)](<https://github.com/malach-it/boruta_auth/commit/d510fc218b883cda2018bfd47bc3bbbade3f8e65>)
- [cna\.erlef\.org](<https://cna.erlef.org/cves/CVE-2026-147604.html>)
- [osv\.dev](<https://osv.dev/vulnerability/EEF-CVE-2026-147604>)
