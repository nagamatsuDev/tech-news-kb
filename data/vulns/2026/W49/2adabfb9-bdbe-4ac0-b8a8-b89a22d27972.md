---
{
  "uuid": "2adabfb9-bdbe-4ac0-b8a8-b89a22d27972",
  "ids": [
    "CVE-2026-143966"
  ],
  "title": "Nik Voice Ticketing AI before 1.2.5 contains an unrestricted file upload vulnerability that allows unauthenticated attackers to upload PH...",
  "summary": "Nik Voice Ticketing AI before 1.2.5 contains an unrestricted file upload vulnerability that allows unauthenticated attackers to upload PHP files via the /nikvotia/v1/submit REST route. Attackers can send a PHP file as the 'audio' parameter with an audio Content-Type, bypassing disabled type checks, then request it from wp-content/uploads to execute code as the web server user.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-143966",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-143966"
    },
    {
      "kind": "reference",
      "url": "https://plugins.svn.wordpress.org/nik-voice-ticketing-ai/tags/1.2.4/includes/class-nikvotia-api.php",
      "host": "plugins.svn.wordpress.org",
      "label": "plugins.svn.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/changeset/3740426/nik-voice-ticketing-ai",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://wordpress.org/plugins/nik-voice-ticketing-ai/#developers",
      "host": "wordpress.org",
      "label": "wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/nik-voice-ticketing-ai-before-1.2.5-unauthenticated-file-upload-via-rest-submit-endpoint",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-03T14:19:13.973Z",
  "updatedAt": "2026-12-04T17:19:11.017Z",
  "firstSeenAt": "2026-12-03T21:58:32.658Z",
  "week": "2026-W49",
  "titleJa": "Nik Voice Ticketing AI before 1.2.5には、非認証の攻撃者がPH.NET 4.5をアップロードできる無制限のファイルアップロード脆弱性が含まれている。",
  "summaryJa": "1.2.5以前のNik Voice Ticketing AIには、非認証の攻撃者が/nikvotia/v1/submit RESTルート経由でPHPファイルをアップロードできる無制限のファイルアップロード脆弱性が含まれている。....攻撃者は、オーディオコンテンツタイプを持つ'audio'パラメータとしてPHPファイルを送信し、無効なタイプチェックをバイパスし、Webサーバーユーザーとしてコードを実行するためにwp-content/uploadsからそれを要求できます。。"
}
---

# Nik Voice Ticketing AI before 1\.2\.5には、非認証の攻撃者がPH\.NET 4\.5をアップロードできる無制限のファイルアップロード脆弱性が含まれている。

- **ID**: CVE\-2026\-143966
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: PHP
- **公開**: 2026-12-03

## 概要（機械翻訳）

1\.2\.5以前のNik Voice Ticketing AIには、非認証の攻撃者が/nikvotia/v1/submit RESTルート経由でPHPファイルをアップロードできる無制限のファイルアップロード脆弱性が含まれている。\.\.\.\.攻撃者は、オーディオコンテンツタイプを持つ'audio'パラメータとしてPHPファイルを送信し、無効なタイプチェックをバイパスし、Webサーバーユーザーとしてコードを実行するためにwp\-content/uploadsからそれを要求できます。。

## 原文

Nik Voice Ticketing AI before 1\.2\.5 contains an unrestricted file upload vulnerability that allows unauthenticated attackers to upload PHP files via the /nikvotia/v1/submit REST route\. Attackers can send a PHP file as the 'audio' parameter with an audio Content\-Type, bypassing disabled type checks, then request it from wp\-content/uploads to execute code as the web server user\.

## リンク

- [NVD CVE\-2026\-143966](<https://nvd.nist.gov/vuln/detail/CVE-2026-143966>)
- [plugins\.svn\.wordpress\.org](<https://plugins.svn.wordpress.org/nik-voice-ticketing-ai/tags/1.2.4/includes/class-nikvotia-api.php>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/changeset/3740426/nik-voice-ticketing-ai>)
- [wordpress\.org](<https://wordpress.org/plugins/nik-voice-ticketing-ai/#developers>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/nik-voice-ticketing-ai-before-1.2.5-unauthenticated-file-upload-via-rest-submit-endpoint>)
