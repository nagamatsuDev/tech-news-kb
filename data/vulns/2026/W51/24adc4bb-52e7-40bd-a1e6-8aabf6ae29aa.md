---
{
  "uuid": "24adc4bb-52e7-40bd-a1e6-8aabf6ae29aa",
  "ids": [
    "CVE-2026-110006"
  ],
  "title": "The Kids Online Store theme for WordPress is vulnerable to Arbitrary File Upload in all versions up to, and including, 1.0.0 via the kids...",
  "summary": "The Kids Online Store theme for WordPress is vulnerable to Arbitrary File Upload in all versions up to, and including, 1.0.0 via the kids_online_store_install_and_activate_plugin function. This is due to missing capability check and nonce verification on the kids_online_store_install_and_activate_plugin AJAX handler, allowing any authenticated user to supply an arbitrary plugin download URL. This makes it possible for authenticated attackers, with subscriber-level access and above, to upload files that may be executable, which makes remote code execution possible.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-110006",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-110006"
    },
    {
      "kind": "reference",
      "url": "https://themes.trac.wordpress.org/browser/kids-online-store/0.9.8/functions.php#L564",
      "host": "themes.trac.wordpress.org",
      "label": "themes.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://themes.trac.wordpress.org/browser/kids-online-store/0.9.8/functions.php#L591",
      "host": "themes.trac.wordpress.org",
      "label": "themes.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://themes.trac.wordpress.org/browser/kids-online-store/0.9.8/functions.php#L633",
      "host": "themes.trac.wordpress.org",
      "label": "themes.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://themes.trac.wordpress.org/browser/kids-online-store/0.9.8/functions.php#L659",
      "host": "themes.trac.wordpress.org",
      "label": "themes.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://themes.trac.wordpress.org/browser/kids-online-store/0.9.8/functions.php#L673",
      "host": "themes.trac.wordpress.org",
      "label": "themes.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-15T10:19:50.837Z",
  "updatedAt": "2026-12-15T12:19:42.870Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51",
  "titleJa": "WordPressのキッズオンラインストアのテーマは、すべてのバージョンの任意ファイルアップロードに脆弱性があり、子供を通して1.0を含む。",
  "summaryJa": "WordPress の Kids Online Store テーマは、すべてのバージョンで任意ファイルアップロード可能で、kids_online_store_install_and_activate_plugin 関数を介して 1.0.0 を含む。。WordPress は、.これは、Kids_online_store_install_and_activate_plugin AJAX ハンドラに機能チェックと検証が欠落しており、認証済みユーザが Hg** プラグインのダウンロード URL を供給できるためである。これにより、サブスクライバレベルのアクセスなどを持つ認証された攻撃者が実行可能なファイルをアップロードし、リモートコードの実行を可能にする。は実行可能となる。は、実行可能となる。は、実行可能となる。"
}
---

# WordPressのキッズオンラインストアのテーマは、すべてのバージョンの任意ファイルアップロードに脆弱性があり、子供を通して1\.0を含む。

- **ID**: CVE\-2026\-110006
- **危険度**: High（重要） (CVSS 8.8)
- **言語**: PHP
- **公開**: 2026-12-15

## 概要（機械翻訳）

WordPress の Kids Online Store テーマは、すべてのバージョンで任意ファイルアップロード可能で、kids\_online\_store\_install\_and\_activate\_plugin 関数を介して 1\.0\.0 を含む。。WordPress は、\.これは、Kids\_online\_store\_install\_and\_activate\_plugin AJAX ハンドラに機能チェックと検証が欠落しており、認証済みユーザが Hg\*\* プラグインのダウンロード URL を供給できるためである。これにより、サブスクライバレベルのアクセスなどを持つ認証された攻撃者が実行可能なファイルをアップロードし、リモートコードの実行を可能にする。は実行可能となる。は、実行可能となる。は、実行可能となる。

## 原文

The Kids Online Store theme for WordPress is vulnerable to Arbitrary File Upload in all versions up to, and including, 1\.0\.0 via the kids\_online\_store\_install\_and\_activate\_plugin function\. This is due to missing capability check and nonce verification on the kids\_online\_store\_install\_and\_activate\_plugin AJAX handler, allowing any authenticated user to supply an arbitrary plugin download URL\. This makes it possible for authenticated attackers, with subscriber\-level access and above, to upload files that may be executable, which makes remote code execution possible\.

## リンク

- [NVD CVE\-2026\-110006](<https://nvd.nist.gov/vuln/detail/CVE-2026-110006>)
- [themes\.trac\.wordpress\.org](<https://themes.trac.wordpress.org/browser/kids-online-store/0.9.8/functions.php#L564>)
- [themes\.trac\.wordpress\.org](<https://themes.trac.wordpress.org/browser/kids-online-store/0.9.8/functions.php#L591>)
- [themes\.trac\.wordpress\.org](<https://themes.trac.wordpress.org/browser/kids-online-store/0.9.8/functions.php#L633>)
- [themes\.trac\.wordpress\.org](<https://themes.trac.wordpress.org/browser/kids-online-store/0.9.8/functions.php#L659>)
- [themes\.trac\.wordpress\.org](<https://themes.trac.wordpress.org/browser/kids-online-store/0.9.8/functions.php#L673>)
