---
{
  "uuid": "fdbe5df1-1206-41ec-80fd-dbfbdb7598d4",
  "ids": [
    "CVE-2026-138302"
  ],
  "title": "Improperly controlled modification of object attributes in Apache Roller allows any registered user to change another user's account, inc...",
  "summary": "Improperly controlled modification of object attributes in Apache Roller allows any registered user to change another user's account, including a global administrator's, through request parameters added to the form that saves their own profile, and so take over that account.\n\n\n\nThis issue affects Apache Roller from 5.0.0 through 6.1.7.\n\n\n\nUsers are recommended to upgrade to version 6.1.8, which fixes the issue.",
  "titleJa": "Apache Rollerでオブジェクト属性を不適切に管理することで、登録されたユーザが他のユーザのアカウントを変更できる。",
  "summaryJa": "Apache Rollerでオブジェクト属性を不適切に制御することで、登録されたユーザは、自分のプロファイルを保存するフォームに追加される要求パラメータを使用して、グローバル管理者を含む他のユーザのアカウントを変更し、そのアカウントを引き継ぐことができる。.....この問題は Apache Roller に 5.0.0 から 6.1.7 まで影響する。。ユーザはバージョン6.1.8へのアップグレードを推奨される。この問題は解決される。は意的な問題である。度の高いバグは、6.1.8の修正版が報告されている。",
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
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-138302",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-138302"
    },
    {
      "kind": "patch",
      "url": "https://github.com/apache/roller/pull/405",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread/bmn7h4svvp7vpnx5x2ttj1prbpb9jqos",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    },
    {
      "kind": "reference",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/02/11",
      "host": "www.openwall.com",
      "label": "www.openwall.com"
    }
  ],
  "publishedAt": "2026-12-21T15:35:55.280Z",
  "updatedAt": "2026-12-21T16:18:31.013Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# Apache Rollerでオブジェクト属性を不適切に管理することで、登録されたユーザが他のユーザのアカウントを変更できる。

- **ID**: CVE\-2026\-138302
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-21

## 概要（機械翻訳）

Apache Rollerでオブジェクト属性を不適切に制御することで、登録されたユーザは、自分のプロファイルを保存するフォームに追加される要求パラメータを使用して、グローバル管理者を含む他のユーザのアカウントを変更し、そのアカウントを引き継ぐことができる。\.\.\.\.\.この問題は Apache Roller に 5\.0\.0 から 6\.1\.7 まで影響する。。ユーザはバージョン6\.1\.8へのアップグレードを推奨される。この問題は解決される。は意的な問題である。度の高いバグは、6\.1\.8の修正版が報告されている。

## 原文

Improperly controlled modification of object attributes in Apache Roller allows any registered user to change another user's account, including a global administrator's, through request parameters added to the form that saves their own profile, and so take over that account\.
  
This issue affects Apache Roller from 5\.0\.0 through 6\.1\.7\.
  
Users are recommended to upgrade to version 6\.1\.8, which fixes the issue\.

## リンク

- [NVD CVE\-2026\-138302](<https://nvd.nist.gov/vuln/detail/CVE-2026-138302>)
- [修正 \(github\.com\)](<https://github.com/apache/roller/pull/405>)
- [lists\.apache\.org](<https://lists.apache.org/thread/bmn7h4svvp7vpnx5x2ttj1prbpb9jqos>)
- [www\.openwall\.com](<https://www.openwall.com/lists/oss-security/2026/12/02/11>)
