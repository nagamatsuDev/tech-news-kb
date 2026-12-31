---
{
  "uuid": "cbcbdcb6-c60a-4fe0-b8f9-a58464d0bea1",
  "ids": [
    "CVE-2026-65691"
  ],
  "title": "Microweber CMS before 2.0.21 contains an unsafe reflection vulnerability in the /api/{all} route handled by ApiController::api() that all...",
  "summary": "Microweber CMS before 2.0.21 contains an unsafe reflection vulnerability in the /api/{all} route handled by ApiController::api() that allows unauthenticated attackers to invoke methods of arbitrary already-loaded PHP classes. The route is in the public.web middleware group with no authentication or CSRF check, and the dispatcher's class_is_already_here branch instantiates the class named in the URL path and calls the requested method with attacker-controlled request parameters without checking the api_expose allow-list that the autoload branch enforces. Attackers can call classes such as DatabaseManager to read and write the database directly, for example to create an administrator account.",
  "titleJa": "2.0.21以前のMicroweber CMSは、ApiController::api()によって処理される /api/{all} ルートに安全でないリフレクション脆弱性を含んでいる。",
  "summaryJa": "2.0.21以前のMicroweber CMSには、ApiController::api()によって処理される/api/{all}ルートに安全でないリフレクション脆弱性が含まれている。認証されていない攻撃者は、既にロードされたPHPクラスのHgBraryメソッドを呼び出すことができる。は、...。ルートは、認証や CSRF チェックのない public.web ミドルウェアグループにあり、 Dispatcher の class_is_ready_here ブランチは URL パスに指定されたクラスをインスタンス化し、自動ロードブランチが強制する api_exposeallow-list をチェックせずに、アタッカー制御の要求パラメーターで要求されたメソッドを呼び出します。",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-65691",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-65691"
    },
    {
      "kind": "patch",
      "url": "https://github.com/microweber/microweber/commit/e639d26e61b989b100f8b6f6bb78c0cecca79b99",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/microweber/microweber",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/microweber/microweber/releases/tag/v2.0.21",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/microweber-cms-before-2.0.21-unauthenticated-arbitrary-class-method-invocation-via-api-dispatcher",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-29T21:18:49.560Z",
  "updatedAt": "2026-12-30T14:21:12.287Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# 2\.0\.21以前のMicroweber CMSは、ApiController\:\:api\(\)によって処理される /api/\{all\} ルートに安全でないリフレクション脆弱性を含んでいる。

- **ID**: CVE\-2026\-65691
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: PHP
- **公開**: 2026-12-29

## 概要（機械翻訳）

2\.0\.21以前のMicroweber CMSには、ApiController\:\:api\(\)によって処理される/api/\{all\}ルートに安全でないリフレクション脆弱性が含まれている。認証されていない攻撃者は、既にロードされたPHPクラスのHgBraryメソッドを呼び出すことができる。は、\.\.\.。ルートは、認証や CSRF チェックのない public\.web ミドルウェアグループにあり、 Dispatcher の class\_is\_ready\_here ブランチは URL パスに指定されたクラスをインスタンス化し、自動ロードブランチが強制する api\_exposeallow\-list をチェックせずに、アタッカー制御の要求パラメーターで要求されたメソッドを呼び出します。

## 原文

Microweber CMS before 2\.0\.21 contains an unsafe reflection vulnerability in the /api/\{all\} route handled by ApiController\:\:api\(\) that allows unauthenticated attackers to invoke methods of arbitrary already\-loaded PHP classes\. The route is in the public\.web middleware group with no authentication or CSRF check, and the dispatcher's class\_is\_already\_here branch instantiates the class named in the URL path and calls the requested method with attacker\-controlled request parameters without checking the api\_expose allow\-list that the autoload branch enforces\. Attackers can call classes such as DatabaseManager to read and write the database directly, for example to create an administrator account\.

## リンク

- [NVD CVE\-2026\-65691](<https://nvd.nist.gov/vuln/detail/CVE-2026-65691>)
- [修正 \(github\.com\)](<https://github.com/microweber/microweber/commit/e639d26e61b989b100f8b6f6bb78c0cecca79b99>)
- [github\.com](<https://github.com/microweber/microweber>)
- [github\.com](<https://github.com/microweber/microweber/releases/tag/v2.0.21>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/microweber-cms-before-2.0.21-unauthenticated-arbitrary-class-method-invocation-via-api-dispatcher>)
