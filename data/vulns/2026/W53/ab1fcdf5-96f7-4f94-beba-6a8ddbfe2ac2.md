---
{
  "uuid": "ab1fcdf5-96f7-4f94-beba-6a8ddbfe2ac2",
  "ids": [
    "CVE-2026-162900"
  ],
  "title": "Gately 0.3.0 before 0.8.3 contains an authentication bypass vulnerability in GitHub sign-in that allows attackers to spoof allowed identi...",
  "summary": "Gately 0.3.0 before 0.8.3 contains an authentication bypass vulnerability in GitHub sign-in that allows attackers to spoof allowed identities by matching numeric IDs. Attackers can register a GitHub account whose login name equals an allow-listed numeric account ID, which allowed() in internal/thirdauth/allow.go accepts, to obtain an administrator console session.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://github.com/wangwanjie/gately/security/advisories/GHSA-hpg6-hf78-4xpp",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162900",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162900"
    },
    {
      "kind": "patch",
      "url": "https://github.com/wangwanjie/gately/commit/d7df14b4b62247907a416b2358a3bf9489982e2f",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/wangwanjie/gately/blob/v0.8.1/internal/app/thirdlogin.go#L200-L211",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/wangwanjie/gately/blob/v0.8.1/internal/thirdauth/allow.go#L45-L59",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/wangwanjie/gately/blob/v0.8.1/internal/thirdauth/provider.go#L326-L329",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/wangwanjie/gately/releases/tag/v0.8.3",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/gately-0.3.0-before-0.8.3-authentication-bypass-via-all-digit-github-login-name",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-31T03:18:13.170Z",
  "updatedAt": "2026-12-31T19:18:32.163Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# Gately 0\.3\.0 before 0\.8\.3 contains an authentication bypass vulnerability in GitHub sign\-in that allows attackers to spoof allowed identi\.\.\.

- **ID**: CVE\-2026\-162900
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-31

## 原文

Gately 0\.3\.0 before 0\.8\.3 contains an authentication bypass vulnerability in GitHub sign\-in that allows attackers to spoof allowed identities by matching numeric IDs\. Attackers can register a GitHub account whose login name equals an allow\-listed numeric account ID, which allowed\(\) in internal/thirdauth/allow\.go accepts, to obtain an administrator console session\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/wangwanjie/gately/security/advisories/GHSA-hpg6-hf78-4xpp>)
- [NVD CVE\-2026\-162900](<https://nvd.nist.gov/vuln/detail/CVE-2026-162900>)
- [修正 \(github\.com\)](<https://github.com/wangwanjie/gately/commit/d7df14b4b62247907a416b2358a3bf9489982e2f>)
- [github\.com](<https://github.com/wangwanjie/gately/blob/v0.8.1/internal/app/thirdlogin.go#L200-L211>)
- [github\.com](<https://github.com/wangwanjie/gately/blob/v0.8.1/internal/thirdauth/allow.go#L45-L59>)
- [github\.com](<https://github.com/wangwanjie/gately/blob/v0.8.1/internal/thirdauth/provider.go#L326-L329>)
- [github\.com](<https://github.com/wangwanjie/gately/releases/tag/v0.8.3>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/gately-0.3.0-before-0.8.3-authentication-bypass-via-all-digit-github-login-name>)
