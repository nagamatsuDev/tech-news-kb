---
{
  "uuid": "2d88dbbc-2b45-4c1a-a7ba-923fbddb9b08",
  "ids": [
    "CVE-2026-137330"
  ],
  "title": "vBulletin before 6.2.2 Patch Level 1, 6.2.3 Patch Level 1 and 6.2.4 Patch Level 1 contains a PHP object injection vulnerability in BBCode...",
  "summary": "vBulletin before 6.2.2 Patch Level 1, 6.2.3 Patch Level 1 and 6.2.4 Patch Level 1 contains a PHP object injection vulnerability in BBCode attachment settings parsed via the contententry_editor render endpoint. Unauthenticated attackers can send an [ATTACH=CONFIG] tag with a serialized object chain passed to unserialize() to call arbitrary PHP functions and execute operating system commands.",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137330",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-137330"
    },
    {
      "kind": "reference",
      "url": "https://duartecsantos.github.io/posts/vbulletin2shell/",
      "host": "duartecsantos.github.io",
      "label": "duartecsantos.github.io"
    },
    {
      "kind": "reference",
      "url": "https://forum.vbulletin.com/forum/vbulletin-announcements/vbulletin-announcements_aa/4513670-security-patch-released-for-self-hosted-vbulletin-6-2-4-6-2-3-and-6-2-2",
      "host": "forum.vbulletin.com",
      "label": "forum.vbulletin.com"
    },
    {
      "kind": "reference",
      "url": "https://vbulletin2shell.com/",
      "host": "vbulletin2shell.com",
      "label": "vbulletin2shell.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/vbulletin-before-6.2.2-patch-level-1-6.2.3-patch-level-1-and-6.2.4-patch-level-1-unauthenticated-rce-via-php-object-injection-vbulletin2shell",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-02T17:17:25.510Z",
  "updatedAt": "2026-12-05T23:18:32.963Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49",
  "titleJa": "v Bulletin before 6.2.2 Patch Level 1, 6.2.3 Patch Level 1 および 6.2.4 Patch Level 1 は BBCode に PHP オブジェクト注入脆弱性を含む。",
  "summaryJa": "v Bulletin before 6.2.2 Patch Level 1, 6.2.3 Patch Level 1 および 6.2.4 Patch Level 1 は、Contententry_editor レンダリングエンドポイントを通じて解析される BBCode 添付ファイルに PHP オブジェクト注入脆弱性を含む。.......。.....。。。。。 。 。 。 。 。。。 。 。。。 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。認証されていない攻撃者は、unserialize()に渡されるシリアル化されたオブジェクトチェーンを持つ[ATTACH=CONFIG]タグを送信して、Hg%rary PHP関数を呼び出し、オペレーティングシステムコマンドを実行することができる。は、.............................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................   ......... ...  ... ......... ... ..."
}
---

# v Bulletin before 6\.2\.2 Patch Level 1, 6\.2\.3 Patch Level 1 および 6\.2\.4 Patch Level 1 は BBCode に PHP オブジェクト注入脆弱性を含む。

- **ID**: CVE\-2026\-137330
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: PHP
- **公開**: 2026-12-02

## 概要（機械翻訳）

v Bulletin before 6\.2\.2 Patch Level 1, 6\.2\.3 Patch Level 1 および 6\.2\.4 Patch Level 1 は、Contententry\_editor レンダリングエンドポイントを通じて解析される BBCode 添付ファイルに PHP オブジェクト注入脆弱性を含む。\.\.\.\.\.\.\.。\.\.\.\.\.。。。。。 。 。 。 。 。。。 。 。。。 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。認証されていない攻撃者は、unserialize\(\)に渡されるシリアル化されたオブジェクトチェーンを持つ\[ATTACH\=CONFIG\]タグを送信して、Hg%rary PHP関数を呼び出し、オペレーティングシステムコマンドを実行することができる。は、\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.   \.\.\.\.\.\.\.\.\. \.\.\.  \.\.\. \.\.\.\.\.\.\.\.\. \.\.\. \.\.\.

## 原文

vBulletin before 6\.2\.2 Patch Level 1, 6\.2\.3 Patch Level 1 and 6\.2\.4 Patch Level 1 contains a PHP object injection vulnerability in BBCode attachment settings parsed via the contententry\_editor render endpoint\. Unauthenticated attackers can send an \[ATTACH\=CONFIG\] tag with a serialized object chain passed to unserialize\(\) to call arbitrary PHP functions and execute operating system commands\.

## リンク

- [NVD CVE\-2026\-137330](<https://nvd.nist.gov/vuln/detail/CVE-2026-137330>)
- [duartecsantos\.github\.io](<https://duartecsantos.github.io/posts/vbulletin2shell/>)
- [forum\.vbulletin\.com](<https://forum.vbulletin.com/forum/vbulletin-announcements/vbulletin-announcements_aa/4513670-security-patch-released-for-self-hosted-vbulletin-6-2-4-6-2-3-and-6-2-2>)
- [vbulletin2shell\.com](<https://vbulletin2shell.com/>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/vbulletin-before-6.2.2-patch-level-1-6.2.3-patch-level-1-and-6.2.4-patch-level-1-unauthenticated-rce-via-php-object-injection-vbulletin2shell>)
