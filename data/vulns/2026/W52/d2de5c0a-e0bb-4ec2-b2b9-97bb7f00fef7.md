---
{
  "uuid": "d2de5c0a-e0bb-4ec2-b2b9-97bb7f00fef7",
  "ids": [
    "CVE-2026-159141"
  ],
  "title": "FileGator 8.0.0-rc1 before 8.1.3 contains an authentication bypass vulnerability in Provider.fetch() that caches SQL user lookups under l...",
  "summary": "FileGator 8.0.0-rc1 before 8.1.3 contains an authentication bypass vulnerability in Provider.fetch() that caches SQL user lookups under lowercased usernames without verifying the requested name. On case-sensitive databases like PostgreSQL, attackers can poison the cache with case-variant usernames to lock out accounts or hijack sessions through linked SSO sign-ins.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:L",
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
      "url": "https://github.com/filegator/filegator/security/advisories/GHSA-xjx4-99g9-phcf",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159141",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-159141"
    },
    {
      "kind": "patch",
      "url": "https://github.com/filegator/filegator/commit/8ed41a803255fcf3edb7385850de1696d4649ddf",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/filegator/filegator/blob/v8.1.2/internal/auth/sql/sql.go#L383-L426",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/filegator/filegator/releases/tag/v8.1.3",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/filegator-8.0.0-rc1-before-8.1.3-authentication-bypass-via-case-insensitive-user-cache",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-24T00:19:18.157Z",
  "updatedAt": "2026-12-24T00:19:18.330Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# FileGator 8\.0\.0\-rc1 before 8\.1\.3 contains an authentication bypass vulnerability in Provider\.fetch\(\) that caches SQL user lookups under l\.\.\.

- **ID**: CVE\-2026\-159141
- **危険度**: High（重要） (CVSS 8.3)
- **公開**: 2026-12-24

## 原文

FileGator 8\.0\.0\-rc1 before 8\.1\.3 contains an authentication bypass vulnerability in Provider\.fetch\(\) that caches SQL user lookups under lowercased usernames without verifying the requested name\. On case\-sensitive databases like PostgreSQL, attackers can poison the cache with case\-variant usernames to lock out accounts or hijack sessions through linked SSO sign\-ins\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/filegator/filegator/security/advisories/GHSA-xjx4-99g9-phcf>)
- [NVD CVE\-2026\-159141](<https://nvd.nist.gov/vuln/detail/CVE-2026-159141>)
- [修正 \(github\.com\)](<https://github.com/filegator/filegator/commit/8ed41a803255fcf3edb7385850de1696d4649ddf>)
- [github\.com](<https://github.com/filegator/filegator/blob/v8.1.2/internal/auth/sql/sql.go#L383-L426>)
- [github\.com](<https://github.com/filegator/filegator/releases/tag/v8.1.3>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/filegator-8.0.0-rc1-before-8.1.3-authentication-bypass-via-case-insensitive-user-cache>)
