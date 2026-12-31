---
{
  "uuid": "efc8d3f3-bda7-4f51-b7c7-0e1e6feeb79b",
  "ids": [
    "CVE-2026-162660"
  ],
  "title": "DoliMods FileManager through 6.0.1 contains a missing authorization vulnerability in htdocs/filemanager/ajaxfileuploader.php that allows ...",
  "summary": "DoliMods FileManager through 6.0.1 contains a missing authorization vulnerability in htdocs/filemanager/ajaxfileuploader.php that allows authenticated users to write files to arbitrary directories via the upload_dir parameter. Low-privileged users can upload files into web-server-writable directories like the PHP session directory and forge session files to gain Dolibarr administrator access.",
  "titleJa": "DoliMods FileManagerは6.0.1で、htdocs/filemanager/ajaxfileuploader.phpに不足している認証脆弱性がある。",
  "summaryJa": "6.0.1 の DoliMods FileManager は、認証されたユーザが upload_dir パラメーターを通して HgB* の ディレクトリにファイルを書けるようにするために、 htdocs/filemanager/ajaxfileuploader.php に不足した認可脆弱性を含んでいる。は、..。...。。。低特権ユーザは、PHPセッションディレクトリのようなWebサーバーで記述可能なディレクトリにファイルをアップロードし、セッションファイルを偽造してDolibarr管理者にアクセスすることができる。はDolibarrアドミニストレータが利用できる。は、Dolibarrアドミニストレータがアクセスできるようにする。は、PHPセッションディレクトリは、Dolibarrアドミニストレータがアクセス可能。は、サーバーが、サーバーに書き込む。",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162660",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162660"
    },
    {
      "kind": "patch",
      "url": "https://github.com/DoliCloud/DoliMods/commit/067b44f4869b6cb5fe7d10247e17d8c43ea6043c",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/DoliCloud/DoliMods/blob/d06d84c4c6c0553308a0a7ea2f3e0314a259d5bd/htdocs/filemanager/ajaxfileuploader.php#L56-L101",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/dolimods-filemanager-through-6.0.1-arbitrary-file-write-via-ajaxfileuploader-php",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-30T19:18:44.537Z",
  "updatedAt": "2026-12-30T21:19:01.120Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# DoliMods FileManagerは6\.0\.1で、htdocs/filemanager/ajaxfileuploader\.phpに不足している認証脆弱性がある。

- **ID**: CVE\-2026\-162660
- **危険度**: High（重要） (CVSS 8.8)
- **言語**: PHP
- **公開**: 2026-12-30

## 概要（機械翻訳）

6\.0\.1 の DoliMods FileManager は、認証されたユーザが upload\_dir パラメーターを通して HgB\* の ディレクトリにファイルを書けるようにするために、 htdocs/filemanager/ajaxfileuploader\.php に不足した認可脆弱性を含んでいる。は、\.\.。\.\.\.。。。低特権ユーザは、PHPセッションディレクトリのようなWebサーバーで記述可能なディレクトリにファイルをアップロードし、セッションファイルを偽造してDolibarr管理者にアクセスすることができる。はDolibarrアドミニストレータが利用できる。は、Dolibarrアドミニストレータがアクセスできるようにする。は、PHPセッションディレクトリは、Dolibarrアドミニストレータがアクセス可能。は、サーバーが、サーバーに書き込む。

## 原文

DoliMods FileManager through 6\.0\.1 contains a missing authorization vulnerability in htdocs/filemanager/ajaxfileuploader\.php that allows authenticated users to write files to arbitrary directories via the upload\_dir parameter\. Low\-privileged users can upload files into web\-server\-writable directories like the PHP session directory and forge session files to gain Dolibarr administrator access\.

## リンク

- [NVD CVE\-2026\-162660](<https://nvd.nist.gov/vuln/detail/CVE-2026-162660>)
- [修正 \(github\.com\)](<https://github.com/DoliCloud/DoliMods/commit/067b44f4869b6cb5fe7d10247e17d8c43ea6043c>)
- [github\.com](<https://github.com/DoliCloud/DoliMods/blob/d06d84c4c6c0553308a0a7ea2f3e0314a259d5bd/htdocs/filemanager/ajaxfileuploader.php#L56-L101>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/dolimods-filemanager-through-6.0.1-arbitrary-file-write-via-ajaxfileuploader-php>)
