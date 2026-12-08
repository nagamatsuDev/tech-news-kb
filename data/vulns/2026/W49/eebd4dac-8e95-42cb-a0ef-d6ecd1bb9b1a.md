---
{
  "uuid": "eebd4dac-8e95-42cb-a0ef-d6ecd1bb9b1a",
  "ids": [
    "CVE-2026-138445"
  ],
  "title": "Umami through 3.5.0 contains an sql injection vulnerability that allows share token holders or authenticated users to inject SQL by suppl...",
  "summary": "Umami through 3.5.0 contains an sql injection vulnerability that allows share token holders or authenticated users to inject SQL by supplying a crafted prefix field in Reports API object filters. Attackers can send crafted filters to /api/reports/ endpoints, which getFilterQuery concatenates unquoted into Postgres WHERE clauses, to read or modify data beyond the requested website.",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.9,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-138445",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-138445"
    },
    {
      "kind": "patch",
      "url": "https://github.com/umami-software/umami/commit/98937e71bd776a44c58190051a58cdac811a5daf",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/umami-software/umami",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/umami-software/umami/blob/d3c62a805beda8643cb468924dda38617fb4c286/src/lib/params.ts#L84-L91",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/umami-software/umami/blob/d3c62a805beda8643cb468924dda38617fb4c286/src/lib/prisma.ts#L194",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-11-29T23:17:01.870Z",
  "updatedAt": "2026-12-04T17:08:44.137Z",
  "firstSeenAt": "2026-11-30T03:56:08.693Z",
  "week": "2026-W49",
  "titleJa": "Umamiから3.5.0にはsqlインジェクション脆弱性があり、共有トークン保持者や認証済みユーザがSQLをサポートで注入できる。",
  "summaryJa": "Umamiから3.5.0には、Reports APIオブジェクトフィルタに接頭辞フィールドを指定することで、共有トークン保持者や認証ユーザにSQLを注入可能にするSQLインジェクション脆弱性が含まれている。....攻撃者は、/api/report/endpointsにグラフ化されたフィルタを送信し、Postgres WHERE条項に引用されていないフィルタをgetFilterQueryで接続することで、要求されたWebサイト以外のデータを読み込んだり、修正したりできます。"
}
---

# Umamiから3\.5\.0にはsqlインジェクション脆弱性があり、共有トークン保持者や認証済みユーザがSQLをサポートで注入できる。

- **ID**: CVE\-2026\-138445
- **危険度**: Critical（緊急） (CVSS 9.9)
- **公開**: 2026-11-29

## 概要（機械翻訳）

Umamiから3\.5\.0には、Reports APIオブジェクトフィルタに接頭辞フィールドを指定することで、共有トークン保持者や認証ユーザにSQLを注入可能にするSQLインジェクション脆弱性が含まれている。\.\.\.\.攻撃者は、/api/report/endpointsにグラフ化されたフィルタを送信し、Postgres WHERE条項に引用されていないフィルタをgetFilterQueryで接続することで、要求されたWebサイト以外のデータを読み込んだり、修正したりできます。

## 原文

Umami through 3\.5\.0 contains an sql injection vulnerability that allows share token holders or authenticated users to inject SQL by supplying a crafted prefix field in Reports API object filters\. Attackers can send crafted filters to /api/reports/ endpoints, which getFilterQuery concatenates unquoted into Postgres WHERE clauses, to read or modify data beyond the requested website\.

## リンク

- [NVD CVE\-2026\-138445](<https://nvd.nist.gov/vuln/detail/CVE-2026-138445>)
- [修正 \(github\.com\)](<https://github.com/umami-software/umami/commit/98937e71bd776a44c58190051a58cdac811a5daf>)
- [github\.com](<https://github.com/umami-software/umami>)
- [github\.com](<https://github.com/umami-software/umami/blob/d3c62a805beda8643cb468924dda38617fb4c286/src/lib/params.ts#L84-L91>)
- [github\.com](<https://github.com/umami-software/umami/blob/d3c62a805beda8643cb468924dda38617fb4c286/src/lib/prisma.ts#L194>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix>)
