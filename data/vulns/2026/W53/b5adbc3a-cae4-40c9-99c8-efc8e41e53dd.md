---
{
  "uuid": "b5adbc3a-cae4-40c9-99c8-efc8e41e53dd",
  "ids": [
    "CVE-2026-162663"
  ],
  "title": "Aralez before 0.96.2 contains an incorrect authorization vulnerability in ForwardAuth::validate() that sets X-Forwarded-Uri to the auth e...",
  "summary": "Aralez before 0.96.2 contains an incorrect authorization vulnerability in ForwardAuth::validate() that sets X-Forwarded-Uri to the auth endpoint path instead of the requested path. Unauthenticated attackers can bypass path-based auth rules when the auth service permits its own endpoint, reading protected responses and invoking protected upstream operations.",
  "titleJa": "Aralez before 0.96.2には、X-Forwarded-Uriを認証にセットするForwardAuth::validate()に誤った承認脆弱性が含まれている。",
  "summaryJa": "前のAralez 0.96.2には、要求されたパスではなく、X-Forwarded-Uriをauthエンドポイントパスに設定するForwardAuth::validate()に不正な承認脆弱性が含まれている。は、.....の関数のコードである。認証されていない攻撃者は、認証サービスが独自のエンドポイントを承認し、保護された応答を読み、保護された上流操作を呼び出した場合、パスベースの認証ルールをバイパスできます。。認証は、認証された認証ルールのパスベースの認証ルールをバイパスする。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N",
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
      "url": "https://github.com/sadoyan/aralez/security/advisories/GHSA-7grq-7wfg-q3mv",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162663",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162663"
    },
    {
      "kind": "patch",
      "url": "https://github.com/sadoyan/aralez/commit/b85ef26a8131a22d87340bb5d958afe2da61b3f2",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/sadoyan/aralez/blob/v.0.96.1/src/auth/forward.rs#L30-L34",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/sadoyan/aralez/blob/v.0.96.1/src/auth/forward.rs#L59-L62",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/sadoyan/aralez/releases/tag/v.0.96.2",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/aralez-before-0.96.2-incorrect-authorization-via-forward-auth-x-forwarded-uri",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-30T19:18:45.207Z",
  "updatedAt": "2026-12-30T21:19:02.383Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# Aralez before 0\.96\.2には、X\-Forwarded\-Uriを認証にセットするForwardAuth\:\:validate\(\)に誤った承認脆弱性が含まれている。

- **ID**: CVE\-2026\-162663
- **危険度**: Critical（緊急） (CVSS 9.1)
- **公開**: 2026-12-30

## 概要（機械翻訳）

前のAralez 0\.96\.2には、要求されたパスではなく、X\-Forwarded\-Uriをauthエンドポイントパスに設定するForwardAuth\:\:validate\(\)に不正な承認脆弱性が含まれている。は、\.\.\.\.\.の関数のコードである。認証されていない攻撃者は、認証サービスが独自のエンドポイントを承認し、保護された応答を読み、保護された上流操作を呼び出した場合、パスベースの認証ルールをバイパスできます。。認証は、認証された認証ルールのパスベースの認証ルールをバイパスする。。

## 原文

Aralez before 0\.96\.2 contains an incorrect authorization vulnerability in ForwardAuth\:\:validate\(\) that sets X\-Forwarded\-Uri to the auth endpoint path instead of the requested path\. Unauthenticated attackers can bypass path\-based auth rules when the auth service permits its own endpoint, reading protected responses and invoking protected upstream operations\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/sadoyan/aralez/security/advisories/GHSA-7grq-7wfg-q3mv>)
- [NVD CVE\-2026\-162663](<https://nvd.nist.gov/vuln/detail/CVE-2026-162663>)
- [修正 \(github\.com\)](<https://github.com/sadoyan/aralez/commit/b85ef26a8131a22d87340bb5d958afe2da61b3f2>)
- [github\.com](<https://github.com/sadoyan/aralez/blob/v.0.96.1/src/auth/forward.rs#L30-L34>)
- [github\.com](<https://github.com/sadoyan/aralez/blob/v.0.96.1/src/auth/forward.rs#L59-L62>)
- [github\.com](<https://github.com/sadoyan/aralez/releases/tag/v.0.96.2>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/aralez-before-0.96.2-incorrect-authorization-via-forward-auth-x-forwarded-uri>)
