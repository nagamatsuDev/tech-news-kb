---
{
  "uuid": "ca5672ee-f80f-4dcd-83c4-026f3fb8aebd",
  "ids": [
    "CVE-2026-19496"
  ],
  "title": "A flaw was found in sources-api-go.",
  "summary": "A flaw was found in sources-api-go. An authenticated remote user can exploit a SQL injection vulnerability by injecting arbitrary SQL expressions through query parameter filtering. This can lead to unauthorized information disclosure of internal database fields, arbitrary PostgreSQL function execution, and denial of service.",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://access.redhat.com/security/cve/CVE-2026-19496",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-19496",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-19496"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2513586",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    }
  ],
  "publishedAt": "2026-12-09T20:25:06.187Z",
  "updatedAt": "2026-12-18T17:20:46.730Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50",
  "titleJa": "はapi-go.comのソースから発見された。",
  "summaryJa": "はapi-go.comのソースから発見された。。は語認証されたリモートユーザは、クエリパラメータフィルタリングを通じてHgJrary SQL式を注入することで、SQLインジェクション脆弱性を利用できる。これにより、内部データベースフィールドの不正な情報の開示、Hgbitrary PostgreSQL関数の実行、およびサービスの拒否につながる可能性があります。。"
}
---

# はapi\-go\.comのソースから発見された。

- **ID**: CVE\-2026\-19496
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-09

## 概要（機械翻訳）

はapi\-go\.comのソースから発見された。。は語認証されたリモートユーザは、クエリパラメータフィルタリングを通じてHgJrary SQL式を注入することで、SQLインジェクション脆弱性を利用できる。これにより、内部データベースフィールドの不正な情報の開示、Hgbitrary PostgreSQL関数の実行、およびサービスの拒否につながる可能性があります。。

## 原文

A flaw was found in sources\-api\-go\. An authenticated remote user can exploit a SQL injection vulnerability by injecting arbitrary SQL expressions through query parameter filtering\. This can lead to unauthorized information disclosure of internal database fields, arbitrary PostgreSQL function execution, and denial of service\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-19496>)
- [NVD CVE\-2026\-19496](<https://nvd.nist.gov/vuln/detail/CVE-2026-19496>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2513586>)
