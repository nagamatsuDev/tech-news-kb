---
{
  "uuid": "f0cffbbd-9022-4f99-afcd-c6cc5ecc8cea",
  "ids": [
    "CVE-2026-160954"
  ],
  "title": "SOGo 2.0.0 before 5.12.13 contains an sql injection vulnerability in recordForEntryWithID: in GCSSessionsFolder.m that allows unauthentic...",
  "summary": "SOGo 2.0.0 before 5.12.13 contains an sql injection vulnerability in recordForEntryWithID: in GCSSessionsFolder.m that allows unauthenticated attackers to inject SQL through an unescaped session key. Attackers can send a crafted authentication cookie processed by SOGoSession valueForSessionKey: to read or modify the SOGo database and authenticate as existing users.",
  "titleJa": "SOGo 2.0.0 before 5.12.13にはRecordForEntryWithIDにsqlインジェクション脆弱性が含まれている。",
  "summaryJa": "バージョン5.12.13以前のSOGo 2.0.0には、RecordForEntryWithID:inGCSSessionsFolder.mにSQLインジェクション脆弱性が含まれている。攻撃者は、SOGoSession値ForSessionKeyで処理されるクラフトされた認証クッキーを送信することができる。sogoデータベースを読み取り、修正し、既存のユーザーとして認証する。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160954",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160954"
    },
    {
      "kind": "patch",
      "url": "https://github.com/Alinto/sogo/commit/868ecbea55c44dd44b970543dea5f4b1dc8c5a5c",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Alinto/sogo/blob/SOGo-5.12.12/SOPE/GDLContentStore/GCSSessionsFolder.m#L199-L222",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Alinto/sogo/blob/SOGo-5.12.12/SoObjects/SOGo/SOGoSession.m#L41-L60",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Alinto/sogo/releases/tag/SOGo-5.12.13",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.sogo.nu/news/2026/sogo-v51213-released.html",
      "host": "www.sogo.nu",
      "label": "www.sogo.nu"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/sogo-2.0.0-before-5.12.13-unauthenticated-sql-injection-via-session-cookie",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-28T17:25:11.970Z",
  "updatedAt": "2026-12-30T19:18:23.187Z",
  "firstSeenAt": "2026-12-29T04:33:02.648Z",
  "week": "2026-W53"
}
---

# SOGo 2\.0\.0 before 5\.12\.13にはRecordForEntryWithIDにsqlインジェクション脆弱性が含まれている。

- **ID**: CVE\-2026\-160954
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-28

## 概要（機械翻訳）

バージョン5\.12\.13以前のSOGo 2\.0\.0には、RecordForEntryWithID\:inGCSSessionsFolder\.mにSQLインジェクション脆弱性が含まれている。攻撃者は、SOGoSession値ForSessionKeyで処理されるクラフトされた認証クッキーを送信することができる。sogoデータベースを読み取り、修正し、既存のユーザーとして認証する。

## 原文

SOGo 2\.0\.0 before 5\.12\.13 contains an sql injection vulnerability in recordForEntryWithID\: in GCSSessionsFolder\.m that allows unauthenticated attackers to inject SQL through an unescaped session key\. Attackers can send a crafted authentication cookie processed by SOGoSession valueForSessionKey\: to read or modify the SOGo database and authenticate as existing users\.

## リンク

- [NVD CVE\-2026\-160954](<https://nvd.nist.gov/vuln/detail/CVE-2026-160954>)
- [修正 \(github\.com\)](<https://github.com/Alinto/sogo/commit/868ecbea55c44dd44b970543dea5f4b1dc8c5a5c>)
- [github\.com](<https://github.com/Alinto/sogo/blob/SOGo-5.12.12/SOPE/GDLContentStore/GCSSessionsFolder.m#L199-L222>)
- [github\.com](<https://github.com/Alinto/sogo/blob/SOGo-5.12.12/SoObjects/SOGo/SOGoSession.m#L41-L60>)
- [github\.com](<https://github.com/Alinto/sogo/releases/tag/SOGo-5.12.13>)
- [www\.sogo\.nu](<https://www.sogo.nu/news/2026/sogo-v51213-released.html>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/sogo-2.0.0-before-5.12.13-unauthenticated-sql-injection-via-session-cookie>)
