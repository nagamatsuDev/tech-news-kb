---
{
  "uuid": "aaadce7a-d73d-4f8d-ba00-ddf84305f680",
  "ids": [
    "CVE-2026-142755"
  ],
  "title": "Improper neutralization of special elements used in an sql command ('sql injection') in SQL Server allows an authorized attacker to eleva...",
  "summary": "Improper neutralization of special elements used in an sql command ('sql injection') in SQL Server allows an authorized attacker to elevate privileges over a network.",
  "titleJa": "SQL Serverのsqlコマンド('sql injection')で使用される特別な要素を不適切な中和することで、承認された攻撃者が.",
  "summaryJa": "SQL Server の sql コマンド ('sql injection') で使われる特別な要素を不適切な中和すると、承認された攻撃者はネットワーク上で特権を昇格させることができる。",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [],
  "products": [
    "microsoft sql server 2017",
    "microsoft sql server 2019",
    "microsoft sql server 2022",
    "microsoft sql server 2025"
  ],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142755",
      "host": "msrc.microsoft.com",
      "label": "ベンダー発表 (msrc.microsoft.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142755",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142755"
    }
  ],
  "publishedAt": "2026-12-08T18:23:31.340Z",
  "updatedAt": "2026-12-29T02:25:08.907Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W50"
}
---

# SQL Serverのsqlコマンド\('sql injection'\)で使用される特別な要素を不適切な中和することで、承認された攻撃者が\.

- **ID**: CVE\-2026\-142755
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-08

## 概要（機械翻訳）

SQL Server の sql コマンド \('sql injection'\) で使われる特別な要素を不適切な中和すると、承認された攻撃者はネットワーク上で特権を昇格させることができる。

## 原文

Improper neutralization of special elements used in an sql command \('sql injection'\) in SQL Server allows an authorized attacker to elevate privileges over a network\.

## リンク

- [ベンダー発表 \(msrc\.microsoft\.com\)](<https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142755>)
- [NVD CVE\-2026\-142755](<https://nvd.nist.gov/vuln/detail/CVE-2026-142755>)
