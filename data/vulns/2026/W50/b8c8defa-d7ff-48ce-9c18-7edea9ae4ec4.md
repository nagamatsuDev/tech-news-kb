---
{
  "uuid": "b8c8defa-d7ff-48ce-9c18-7edea9ae4ec4",
  "ids": [
    "CVE-2026-147843"
  ],
  "title": "Horde IMP before 7.2.2 contains a cross-site request forgery vulnerability in IMP_Basic_Search::_init() that allows remote attackers to r...",
  "summary": "Horde IMP before 7.2.2 contains a cross-site request forgery vulnerability in IMP_Basic_Search::_init() that allows remote attackers to run and save mailbox searches by sending GET requests with the criteria_form parameter lacking session token validation. Attackers can lure logged-in users to a link that saves persistent filters or virtual folders and injects CR LF sequences into IMAP commands to delete messages or grant mailbox access via SETACL.",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147843",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-147843"
    },
    {
      "kind": "patch",
      "url": "https://github.com/horde/Core/commit/20f56894ec55385e73d39d50ac36bebd92d4d4d8",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/horde/imp/commit/0c388e656671b371ca3df4f94ba49e71e70bf9f2",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/horde/imp/commit/8fba6caec7b602a9c5b0ab96d2c4f8f961628c69",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/horde/imp/blob/v7.2.1/lib/Basic/Search.php#L170-L176",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/horde/imp/releases/tag/v7.2.2",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/horde-imp-before-7.2.2-cross-site-request-forgery-via-basic-search-criteria-form",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-09T07:22:47.377Z",
  "updatedAt": "2026-12-11T21:17:16.960Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50",
  "titleJa": "7.2.2以前のHorde IMPには、リモートアタッカーが.NET Coreを実行することを可能にするIMP_Basic_Search::_init()のクロスサイト要求の偽造性が含まれている。",
  "summaryJa": "7.2.2以前のHorde IMPには、リモート攻撃者がセッショントークンの検証を欠いたcriteria_formパラメータでGETリクエストを送信してメールボックス検索を実行および保存できる、IMP_Basic_Search::_init()でのクロスサイトリクエストの脆弱性が含まれている。攻撃者はログインしたユーザーを永続フィルタや仮想フォルダに保存するリンクに誘い、CR LFシーケンスをIMAPコマンドに注入してメッセージを削除したり、SETACL経由でメールボックスへのアクセスを許可したりすることができる。は、...。は.."
}
---

# 7\.2\.2以前のHorde IMPには、リモートアタッカーが\.NET Coreを実行することを可能にするIMP\_Basic\_Search\:\:\_init\(\)のクロスサイト要求の偽造性が含まれている。

- **ID**: CVE\-2026\-147843
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-09

## 概要（機械翻訳）

7\.2\.2以前のHorde IMPには、リモート攻撃者がセッショントークンの検証を欠いたcriteria\_formパラメータでGETリクエストを送信してメールボックス検索を実行および保存できる、IMP\_Basic\_Search\:\:\_init\(\)でのクロスサイトリクエストの脆弱性が含まれている。攻撃者はログインしたユーザーを永続フィルタや仮想フォルダに保存するリンクに誘い、CR LFシーケンスをIMAPコマンドに注入してメッセージを削除したり、SETACL経由でメールボックスへのアクセスを許可したりすることができる。は、\.\.\.。は\.\.

## 原文

Horde IMP before 7\.2\.2 contains a cross\-site request forgery vulnerability in IMP\_Basic\_Search\:\:\_init\(\) that allows remote attackers to run and save mailbox searches by sending GET requests with the criteria\_form parameter lacking session token validation\. Attackers can lure logged\-in users to a link that saves persistent filters or virtual folders and injects CR LF sequences into IMAP commands to delete messages or grant mailbox access via SETACL\.

## リンク

- [NVD CVE\-2026\-147843](<https://nvd.nist.gov/vuln/detail/CVE-2026-147843>)
- [修正 \(github\.com\)](<https://github.com/horde/Core/commit/20f56894ec55385e73d39d50ac36bebd92d4d4d8>)
- [修正 \(github\.com\)](<https://github.com/horde/imp/commit/0c388e656671b371ca3df4f94ba49e71e70bf9f2>)
- [修正 \(github\.com\)](<https://github.com/horde/imp/commit/8fba6caec7b602a9c5b0ab96d2c4f8f961628c69>)
- [github\.com](<https://github.com/horde/imp/blob/v7.2.1/lib/Basic/Search.php#L170-L176>)
- [github\.com](<https://github.com/horde/imp/releases/tag/v7.2.2>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/horde-imp-before-7.2.2-cross-site-request-forgery-via-basic-search-criteria-form>)
