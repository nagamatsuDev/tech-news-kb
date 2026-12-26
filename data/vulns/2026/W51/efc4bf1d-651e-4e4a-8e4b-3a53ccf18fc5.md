---
{
  "uuid": "efc4bf1d-651e-4e4a-8e4b-3a53ccf18fc5",
  "ids": [
    "CVE-2026-125941"
  ],
  "title": "In Valkey 8.1.x before 8.1.13, 9.0.x before 9.0.9, 9.1.x before 9.1.5 and 9.2.x before 9.2.2, sdsnsplitargs_internal() counts a token's l...",
  "summary": "In Valkey 8.1.x before 8.1.13, 9.0.x before 9.0.9, 9.1.x before 9.1.5 and 9.2.x before 9.2.2, sdsnsplitargs_internal() counts a token's length in an unsigned int, so a token longer than 4 GiB gets an undersized heap buffer and is then copied into it without a bound. An authenticated user who can run FUNCTION RESTORE can supply a compressed library of about 47 MiB whose first line expands to such a token, and write more than 4 GiB of attacker-chosen bytes past the buffer. This crashes the server, or can be used to read and overwrite other users' keys that the attacker's ACL denies. The host must be able to supply about 4.2 GiB of memory for the command; maxmemory does not prevent it.",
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
      "url": "https://github.com/valkey-io/valkey/security/advisories/GHSA-7vjv-4h8c-pg64",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-125941",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-125941"
    },
    {
      "kind": "patch",
      "url": "https://github.com/valkey-io/valkey/pull/5823",
      "host": "github.com",
      "label": "修正 (github.com)"
    }
  ],
  "publishedAt": "2026-12-14T15:17:59.767Z",
  "updatedAt": "2026-12-14T22:01:46.663Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51",
  "titleJa": "Valkey 8.1.x before 8.1.13, before Hg.0.9, before Hg.1.5, before Hg.2.2, before Hg.1.5, and Hg.x before Hg.2.2, sdsnsplitargs_internal() はトークンのリ..",
  "summaryJa": "8.1.13 前の Valkey 8.1.x では Hg.0.9, Hg.1.5 以前の Hg.0.x より前の Hg.1.5, Hg.2.x より前の sdnsplitargs_internal() は符号無しのインットでトークンの長さを数えるため、4 GiB より長いトークンはアンダーサイズヒープバッファを取得し、境界なしでコピーされる。.............................................................................................................................................................................. 0.5.......................................................... ...  ............ は.........FUNCTION RESTorREを実行できる認証済みユーザは、最初のラインがそのようなトークンに拡張された約47 mibの圧縮されたライブラリを供給し、バッファを過ぎると攻撃者選択バイトの4 GiB以上を書くことができる。。は、...。。。。。.........                                                                                                                                                                                                                 これはサーバーをクラッシュさせるか、攻撃者のACLが拒否する他のユーザーのキーを読み取り、上書きするために使用できます。。 サーバーは、サーバーが実行した処理を受信し、無効化する。。。。。。。。。。。。。。。この場合、サーバーは、サーバーは、サーバーはサーバーはサーバーはサーバーは、サーバーはサーバーはサーバーは、サーバーは、サーバーは、攻撃者によって、サーバーは、サーバーは、攻撃者、攻撃者、そのアカウントは、そのアカウントは、そのアカウントは、そのアカウントは、その内容は、サーバーは、サーバーから、その姿は、サーバーから、サーバーからなり。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"
}
---

# Valkey 8\.1\.x before 8\.1\.13, before Hg\.0\.9, before Hg\.1\.5, before Hg\.2\.2, before Hg\.1\.5, and Hg\.x before Hg\.2\.2, sdsnsplitargs\_internal\(\) はトークンのリ\.\.

- **ID**: CVE\-2026\-125941
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-14

## 概要（機械翻訳）

8\.1\.13 前の Valkey 8\.1\.x では Hg\.0\.9, Hg\.1\.5 以前の Hg\.0\.x より前の Hg\.1\.5, Hg\.2\.x より前の sdnsplitargs\_internal\(\) は符号無しのインットでトークンの長さを数えるため、4 GiB より長いトークンはアンダーサイズヒープバッファを取得し、境界なしでコピーされる。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. 0\.5\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \.\.\.  \.\.\.\.\.\.\.\.\.\.\.\. は\.\.\.\.\.\.\.\.\.FUNCTION RESTorREを実行できる認証済みユーザは、最初のラインがそのようなトークンに拡張された約47 mibの圧縮されたライブラリを供給し、バッファを過ぎると攻撃者選択バイトの4 GiB以上を書くことができる。。は、\.\.\.。。。。。\.\.\.\.\.\.\.\.\.                                                                                                                                                                                                                 これはサーバーをクラッシュさせるか、攻撃者のACLが拒否する他のユーザーのキーを読み取り、上書きするために使用できます。。 サーバーは、サーバーが実行した処理を受信し、無効化する。。。。。。。。。。。。。。。この場合、サーバーは、サーバーは、サーバーはサーバーはサーバーはサーバーは、サーバーはサーバーはサーバーは、サーバーは、サーバーは、攻撃者によって、サーバーは、サーバーは、攻撃者、攻撃者、そのアカウントは、そのアカウントは、そのアカウントは、そのアカウントは、その内容は、サーバーは、サーバーから、その姿は、サーバーから、サーバーからなり。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。

## 原文

In Valkey 8\.1\.x before 8\.1\.13, 9\.0\.x before 9\.0\.9, 9\.1\.x before 9\.1\.5 and 9\.2\.x before 9\.2\.2, sdsnsplitargs\_internal\(\) counts a token's length in an unsigned int, so a token longer than 4 GiB gets an undersized heap buffer and is then copied into it without a bound\. An authenticated user who can run FUNCTION RESTORE can supply a compressed library of about 47 MiB whose first line expands to such a token, and write more than 4 GiB of attacker\-chosen bytes past the buffer\. This crashes the server, or can be used to read and overwrite other users' keys that the attacker's ACL denies\. The host must be able to supply about 4\.2 GiB of memory for the command; maxmemory does not prevent it\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/valkey-io/valkey/security/advisories/GHSA-7vjv-4h8c-pg64>)
- [NVD CVE\-2026\-125941](<https://nvd.nist.gov/vuln/detail/CVE-2026-125941>)
- [修正 \(github\.com\)](<https://github.com/valkey-io/valkey/pull/5823>)
