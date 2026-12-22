---
{
  "uuid": "de7d7e0d-cc17-4692-8c9e-e3edd2f3ffc7",
  "ids": [
    "CVE-2026-86704"
  ],
  "title": "The PasswordFree WordPress plugin before 1.1.8 does not correctly verify the login code on one of its REST routes, allowing unauthenticat...",
  "summary": "The PasswordFree WordPress plugin before 1.1.8 does not correctly verify the login code on one of its REST routes, allowing unauthenticated attackers to obtain a session for any user of the site, including administrators.",
  "titleJa": "1.1.8以前のパスワードフリーなWordPressプラグインは、RESTルートの1つでログインコードを正確に検証しないため、認証されていない.",
  "summaryJa": "1.1.8以前のパスワードフリーなWordPressプラグインは、RESTルートの1つでログインコードを正確に検証せず、認証されていない攻撃者は管理者を含むサイトのユーザーに対してセッションを取得できる。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-86704",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-86704"
    },
    {
      "kind": "reference",
      "url": "https://wpscan.com/vulnerability/ff9d3053-be3e-4cb9-903e-cea48be9eb15/",
      "host": "wpscan.com",
      "label": "wpscan.com"
    }
  ],
  "publishedAt": "2026-12-21T19:19:11.207Z",
  "updatedAt": "2026-12-21T22:09:51.460Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# 1\.1\.8以前のパスワードフリーなWordPressプラグインは、RESTルートの1つでログインコードを正確に検証しないため、認証されていない\.

- **ID**: CVE\-2026\-86704
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: PHP
- **公開**: 2026-12-21

## 概要（機械翻訳）

1\.1\.8以前のパスワードフリーなWordPressプラグインは、RESTルートの1つでログインコードを正確に検証せず、認証されていない攻撃者は管理者を含むサイトのユーザーに対してセッションを取得できる。

## 原文

The PasswordFree WordPress plugin before 1\.1\.8 does not correctly verify the login code on one of its REST routes, allowing unauthenticated attackers to obtain a session for any user of the site, including administrators\.

## リンク

- [NVD CVE\-2026\-86704](<https://nvd.nist.gov/vuln/detail/CVE-2026-86704>)
- [wpscan\.com](<https://wpscan.com/vulnerability/ff9d3053-be3e-4cb9-903e-cea48be9eb15/>)
