---
{
  "uuid": "e3dbcec4-cd72-438c-9a0c-8b57f3b7e9aa",
  "ids": [
    "CVE-2026-160898"
  ],
  "title": "Teable before 2026-12-27T12-44-51Z.4511 contains an authorization bypass vulnerability that allows authenticated users to control link fi...",
  "summary": "Teable before 2026-12-27T12-44-51Z.4511 contains an authorization bypass vulnerability that allows authenticated users to control link field storage keys without base validation. Attackers can set fkHostTableName, selfKeyName and foreignKeyName to target public.users or other tenants' tables, reading password hashes, adding columns, and dropping tables.",
  "titleJa": "認定ユーザがリンクをコントロールできる認証バイパス脆弱性が、2026-12-27T12-44-51Z.4511より前のテーブルにある。",
  "summaryJa": "2026-12-27T12-44-51Z.4511以前のテーブルには、認証されたユーザがベース検証なしでリンクフィールドストレージキーを制御できる認可バイパス脆弱性が含まれている。は、データ転送の操作をおこなう。は、データ転送をおこなうときに、データ転送をおこなう。は、データ転送を、データ転送を、データ転送の際のデータに格納する。が、データに格納される。は、認証される。は、認証される。、認証は、認証される。、認証は、認証される。が、認証される。。、認証される。、認証される。、認証される。、認証される。。、認証される。。、認証される。、認証される。、認証される。。、認証される。。。。、認証される。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。と、この。。。。。。。。。。。と、この、この、この、この。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。攻撃者は、public.usersまたは他のテナントのテーブルをターゲットとするfoHostTableName、selfKeyNameおよびextraKeyNameを設定し、パスワードハッシュを読み、列を追加し、テーブルをドロップすることができる。.。..................................................................................................................... #............................................................... #.. # # # #. #.. # # # # #. #............. # # # ファイル  # # #      #    :.  : s",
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
      "url": "https://github.com/teableio/teable/security/advisories/GHSA-p597-qx86-mcjg",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160898",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160898"
    },
    {
      "kind": "patch",
      "url": "https://github.com/teableio/teable/commit/c3a1e6993fe31d3ddfff4e31b339818f339d63b0",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/teableio/teable/blob/release.2026-12-19T13-35-10Z.4428/apps/nestjs-backend/src/features/field/open-api/field-open-api-v2.service.ts#L1956-L1962",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/teableio/teable/blob/release.2026-12-19T13-35-10Z.4428/packages/core/src/models/field/field-unions.schema.ts#L47-L51",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/teableio/teable/blob/release.2026-12-19T13-35-10Z.4428/packages/v2/core/src/schemas/field/tableField.schema.ts#L150-L158",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/teableio/teable/releases/tag/release.2026-12-27T12-44-51Z.4511",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/teable-before-2026-12-27t12-44-51z-4511-authorization-bypass-via-link-field-storage-keys",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-28T16:20:05.560Z",
  "updatedAt": "2026-12-28T17:25:07.483Z",
  "firstSeenAt": "2026-12-29T04:33:02.648Z",
  "week": "2026-W53"
}
---

# 認定ユーザがリンクをコントロールできる認証バイパス脆弱性が、2026\-12\-27T12\-44\-51Z\.4511より前のテーブルにある。

- **ID**: CVE\-2026\-160898
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-28

## 概要（機械翻訳）

2026\-12\-27T12\-44\-51Z\.4511以前のテーブルには、認証されたユーザがベース検証なしでリンクフィールドストレージキーを制御できる認可バイパス脆弱性が含まれている。は、データ転送の操作をおこなう。は、データ転送をおこなうときに、データ転送をおこなう。は、データ転送を、データ転送を、データ転送の際のデータに格納する。が、データに格納される。は、認証される。は、認証される。、認証は、認証される。、認証は、認証される。が、認証される。。、認証される。、認証される。、認証される。、認証される。。、認証される。。、認証される。、認証される。、認証される。。、認証される。。。。、認証される。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。と、この。。。。。。。。。。。と、この、この、この、この。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。攻撃者は、public\.usersまたは他のテナントのテーブルをターゲットとするfoHostTableName、selfKeyNameおよびextraKeyNameを設定し、パスワードハッシュを読み、列を追加し、テーブルをドロップすることができる。\.。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \#\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \#\.\. \# \# \# \#\. \#\.\. \# \# \# \# \#\. \#\.\.\.\.\.\.\.\.\.\.\.\.\. \# \# \# ファイル  \# \# \#      \#    \:\.  \: s

## 原文

Teable before 2026\-12\-27T12\-44\-51Z\.4511 contains an authorization bypass vulnerability that allows authenticated users to control link field storage keys without base validation\. Attackers can set fkHostTableName, selfKeyName and foreignKeyName to target public\.users or other tenants' tables, reading password hashes, adding columns, and dropping tables\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/teableio/teable/security/advisories/GHSA-p597-qx86-mcjg>)
- [NVD CVE\-2026\-160898](<https://nvd.nist.gov/vuln/detail/CVE-2026-160898>)
- [修正 \(github\.com\)](<https://github.com/teableio/teable/commit/c3a1e6993fe31d3ddfff4e31b339818f339d63b0>)
- [github\.com](<https://github.com/teableio/teable/blob/release.2026-12-19T13-35-10Z.4428/apps/nestjs-backend/src/features/field/open-api/field-open-api-v2.service.ts#L1956-L1962>)
- [github\.com](<https://github.com/teableio/teable/blob/release.2026-12-19T13-35-10Z.4428/packages/core/src/models/field/field-unions.schema.ts#L47-L51>)
- [github\.com](<https://github.com/teableio/teable/blob/release.2026-12-19T13-35-10Z.4428/packages/v2/core/src/schemas/field/tableField.schema.ts#L150-L158>)
- [github\.com](<https://github.com/teableio/teable/releases/tag/release.2026-12-27T12-44-51Z.4511>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/teable-before-2026-12-27t12-44-51z-4511-authorization-bypass-via-link-field-storage-keys>)
