---
{
  "uuid": "2bae7af8-42ed-4cb1-beae-dbdd985f4d4f",
  "ids": [
    "CVE-2026-157897"
  ],
  "title": "SeaDoc sdoc-server through 3.0.11 contains a prototype pollution vulnerability in applyOperations() that allows authenticated users or ed...",
  "summary": "SeaDoc sdoc-server through 3.0.11 contains a prototype pollution vulnerability in applyOperations() that allows authenticated users or edit-enabled share link holders to write Object.prototype keys via crafted slate operations. Attackers can send set_node and insert_node operations with __proto__ paths to bypass auth checks, inject SQL through the MySQL connection, and execute OS commands via Seahub pickle deserialization.",
  "titleJa": "SeaDoc sdoc-server through 3.0.11には、認証されたユーザまたは.NETアプリケーションを.NETで実行可能にする、applyOperations()でのプロトタイプ汚染脆弱性が含まれている。",
  "summaryJa": "SeaDoc sdoc-server through 3.0.11には、認証済みユーザや編集可能な共有リンク保持者が、クラフトされたスレート操作でObject.prototypeキーを書くことができる、applyOperations()のプロトタイプ汚染脆弱性が含まれている。文書は、.攻撃者は、__proto__パスを持つset_nodeおよびinsert_nodeオペレーションを送信して認証チェックをバイパスし、MySQL接続を通してSQLを注入し、Seahubピクルスデシリアライズを介してOSコマンドを実行することができる。",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-157897",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-157897"
    },
    {
      "kind": "patch",
      "url": "https://github.com/haiwen/sdoc-server/commit/864c159b6a17431afcbaea3d290acde691a66f35",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/haiwen/sdoc-server/pull/204",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/haiwen/sdoc-server/pull/205",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/haiwen/sdoc-server/blob/v3.0.11/src/middleware/auth.js#L24-L50",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/haiwen/sdoc-server/blob/v3.0.11/src/modules/sdoc/utils/slate-utils.js#L74-L109",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/seadoc-sdoc-server-through-3.0.11-prototype-pollution-via-update-document-operation-paths",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-22T16:24:08.600Z",
  "updatedAt": "2026-12-24T16:19:03.107Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# SeaDoc sdoc\-server through 3\.0\.11には、認証されたユーザまたは\.NETアプリケーションを\.NETで実行可能にする、applyOperations\(\)でのプロトタイプ汚染脆弱性が含まれている。

- **ID**: CVE\-2026\-157897
- **危険度**: Critical（緊急） (CVSS 9.9)
- **公開**: 2026-12-22

## 概要（機械翻訳）

SeaDoc sdoc\-server through 3\.0\.11には、認証済みユーザや編集可能な共有リンク保持者が、クラフトされたスレート操作でObject\.prototypeキーを書くことができる、applyOperations\(\)のプロトタイプ汚染脆弱性が含まれている。文書は、\.攻撃者は、\_\_proto\_\_パスを持つset\_nodeおよびinsert\_nodeオペレーションを送信して認証チェックをバイパスし、MySQL接続を通してSQLを注入し、Seahubピクルスデシリアライズを介してOSコマンドを実行することができる。

## 原文

SeaDoc sdoc\-server through 3\.0\.11 contains a prototype pollution vulnerability in applyOperations\(\) that allows authenticated users or edit\-enabled share link holders to write Object\.prototype keys via crafted slate operations\. Attackers can send set\_node and insert\_node operations with \_\_proto\_\_ paths to bypass auth checks, inject SQL through the MySQL connection, and execute OS commands via Seahub pickle deserialization\.

## リンク

- [NVD CVE\-2026\-157897](<https://nvd.nist.gov/vuln/detail/CVE-2026-157897>)
- [修正 \(github\.com\)](<https://github.com/haiwen/sdoc-server/commit/864c159b6a17431afcbaea3d290acde691a66f35>)
- [修正 \(github\.com\)](<https://github.com/haiwen/sdoc-server/pull/204>)
- [修正 \(github\.com\)](<https://github.com/haiwen/sdoc-server/pull/205>)
- [github\.com](<https://github.com/haiwen/sdoc-server/blob/v3.0.11/src/middleware/auth.js#L24-L50>)
- [github\.com](<https://github.com/haiwen/sdoc-server/blob/v3.0.11/src/modules/sdoc/utils/slate-utils.js#L74-L109>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/seadoc-sdoc-server-through-3.0.11-prototype-pollution-via-update-document-operation-paths>)
