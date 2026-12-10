---
{
  "uuid": "dbcec350-feec-496a-ae79-ade6da85b6c8",
  "ids": [
    "CVE-2026-142155"
  ],
  "title": "CodeIgniter4 before 4.7.5 has an upload validation bypass: the is_image and mime_in rules accept filenames whose trailing dots conceal a ...",
  "summary": "CodeIgniter4 before 4.7.5 has an upload validation bypass: the is_image and mime_in rules accept filenames whose trailing dots conceal a PHP extension, and these rules and ext_in accept a PHP extension before the final image extension. Attackers can upload such files to achieve remote code execution when applications keep client-supplied filenames in a web directory that executes PHP.",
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
      "kind": "vendor",
      "url": "https://github.com/codeigniter4/CodeIgniter4/security/advisories/GHSA-4hwf-v4mp-hf6c",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142155",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142155"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/codeigniter4-before-4.7.5-upload-validation-bypass-via-trailing-dots-and-php-extensions",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-02T15:17:26.527Z",
  "updatedAt": "2026-12-03T21:25:45.963Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49",
  "titleJa": "コードイグニター4以前の4.7.5はアップロードによるバリデーションバイパスがあった。",
  "summaryJa": "コードイグニター4 before 4.7.5にはアップロードによるバリデーションバイパスがある: is_image および mime_in ルールは、トレーリングドットが PHP 拡張子を隠蔽するファイル名を受け入れ、これらのルールおよび ext_in は最終イメージ拡張子の前に PHP 拡張子を受け入れる。. コードイグニター4 before 4.7.5は、.ファイル名を指定する。...................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................... ...  .......................................  攻撃者は、クライアントが提供するファイル名をPHPを実行するWebディレクトリに保持するアプリケーションにおいて、リモートコード実行を達成するために、これらのファイルをアップロードすることができる。。本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本」」本本本本」」」本」」本本本」本本本本」」本本本本本本本」」」」」本本」」本本本本本本本」本本本本本本本本本本本本本本」"
}
---

# コードイグニター4以前の4\.7\.5はアップロードによるバリデーションバイパスがあった。

- **ID**: CVE\-2026\-142155
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: PHP
- **公開**: 2026-12-02

## 概要（機械翻訳）

コードイグニター4 before 4\.7\.5にはアップロードによるバリデーションバイパスがある\: is\_image および mime\_in ルールは、トレーリングドットが PHP 拡張子を隠蔽するファイル名を受け入れ、これらのルールおよび ext\_in は最終イメージ拡張子の前に PHP 拡張子を受け入れる。\. コードイグニター4 before 4\.7\.5は、\.ファイル名を指定する。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \.\.\.  \.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.  攻撃者は、クライアントが提供するファイル名をPHPを実行するWebディレクトリに保持するアプリケーションにおいて、リモートコード実行を達成するために、これらのファイルをアップロードすることができる。。本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本本」」本本本本」」」本」」本本本」本本本本」」本本本本本本本」」」」」本本」」本本本本本本本」本本本本本本本本本本本本本本」

## 原文

CodeIgniter4 before 4\.7\.5 has an upload validation bypass\: the is\_image and mime\_in rules accept filenames whose trailing dots conceal a PHP extension, and these rules and ext\_in accept a PHP extension before the final image extension\. Attackers can upload such files to achieve remote code execution when applications keep client\-supplied filenames in a web directory that executes PHP\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/codeigniter4/CodeIgniter4/security/advisories/GHSA-4hwf-v4mp-hf6c>)
- [NVD CVE\-2026\-142155](<https://nvd.nist.gov/vuln/detail/CVE-2026-142155>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/codeigniter4-before-4.7.5-upload-validation-bypass-via-trailing-dots-and-php-extensions>)
