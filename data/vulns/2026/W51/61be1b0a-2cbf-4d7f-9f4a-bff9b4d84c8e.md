---
{
  "uuid": "61be1b0a-2cbf-4d7f-9f4a-bff9b4d84c8e",
  "ids": [
    "CVE-2026-111742"
  ],
  "title": "The Mobile Repair Zone theme for WordPress is vulnerable to arbitrary file upload due to a missing capability check and missing nonce ver...",
  "summary": "The Mobile Repair Zone theme for WordPress is vulnerable to arbitrary file upload due to a missing capability check and missing nonce verification on the mobile_repair_zone_install_and_activate_plugin() AJAX handler in versions up to, and including, 2.5.8. The handler registered via wp_ajax_mobile_repair_zone_install_and_activate_plugin reads attacker-controlled $_POST['plugin_details'] (plugin_url, plugin_text_domain, plugin_main_file) and passes them unchecked into a chain that downloads a ZIP from an attacker-supplied URL, writes it into wp-content/plugins/, unzips it with unzip_file(), and finally invokes activate_plugin() on an attacker-named main file. This makes it possible for authenticated attackers, with Subscriber-level access and above, to upload arbitrary files on the affected site's server which may make remote code execution possible.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-111742",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-111742"
    },
    {
      "kind": "reference",
      "url": "https://themes.trac.wordpress.org/browser/mobile-repair-zone/2.5.6/functions.php#L705",
      "host": "themes.trac.wordpress.org",
      "label": "themes.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://themes.trac.wordpress.org/browser/mobile-repair-zone/2.5.6/functions.php#L732",
      "host": "themes.trac.wordpress.org",
      "label": "themes.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://themes.trac.wordpress.org/browser/mobile-repair-zone/2.5.6/functions.php#L733",
      "host": "themes.trac.wordpress.org",
      "label": "themes.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://themes.trac.wordpress.org/browser/mobile-repair-zone/2.5.6/functions.php#L758",
      "host": "themes.trac.wordpress.org",
      "label": "themes.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://themes.trac.wordpress.org/browser/mobile-repair-zone/2.5.6/functions.php#L774",
      "host": "themes.trac.wordpress.org",
      "label": "themes.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-15T10:19:51.053Z",
  "updatedAt": "2026-12-15T12:19:43.020Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51",
  "titleJa": "WordPressのMobile Repair Zoneテーマは、機能チェックの欠如や、.NET 4.5での欠落により、ファイルアップロードが悪くなる。",
  "summaryJa": "モバイル修復 ワードプレス用のZoneテーマは、.NET 4.5.8までのバージョンにおいてmobile_repair_zone_install_and_activate_plugin() AJAXハンドラ上で、機能チェックの欠落や検証の欠落により、Hgbitraryファイルのアップロードに悪影響します。"
}
---

# WordPressのMobile Repair Zoneテーマは、機能チェックの欠如や、\.NET 4\.5での欠落により、ファイルアップロードが悪くなる。

- **ID**: CVE\-2026\-111742
- **危険度**: High（重要） (CVSS 8.8)
- **言語**: PHP
- **公開**: 2026-12-15

## 概要（機械翻訳）

モバイル修復 ワードプレス用のZoneテーマは、\.NET 4\.5\.8までのバージョンにおいてmobile\_repair\_zone\_install\_and\_activate\_plugin\(\) AJAXハンドラ上で、機能チェックの欠落や検証の欠落により、Hgbitraryファイルのアップロードに悪影響します。

## 原文

The Mobile Repair Zone theme for WordPress is vulnerable to arbitrary file upload due to a missing capability check and missing nonce verification on the mobile\_repair\_zone\_install\_and\_activate\_plugin\(\) AJAX handler in versions up to, and including, 2\.5\.8\. The handler registered via wp\_ajax\_mobile\_repair\_zone\_install\_and\_activate\_plugin reads attacker\-controlled \$\_POST\['plugin\_details'\] \(plugin\_url, plugin\_text\_domain, plugin\_main\_file\) and passes them unchecked into a chain that downloads a ZIP from an attacker\-supplied URL, writes it into wp\-content/plugins/, unzips it with unzip\_file\(\), and finally invokes activate\_plugin\(\) on an attacker\-named main file\. This makes it possible for authenticated attackers, with Subscriber\-level access and above, to upload arbitrary files on the affected site's server which may make remote code execution possible\.

## リンク

- [NVD CVE\-2026\-111742](<https://nvd.nist.gov/vuln/detail/CVE-2026-111742>)
- [themes\.trac\.wordpress\.org](<https://themes.trac.wordpress.org/browser/mobile-repair-zone/2.5.6/functions.php#L705>)
- [themes\.trac\.wordpress\.org](<https://themes.trac.wordpress.org/browser/mobile-repair-zone/2.5.6/functions.php#L732>)
- [themes\.trac\.wordpress\.org](<https://themes.trac.wordpress.org/browser/mobile-repair-zone/2.5.6/functions.php#L733>)
- [themes\.trac\.wordpress\.org](<https://themes.trac.wordpress.org/browser/mobile-repair-zone/2.5.6/functions.php#L758>)
- [themes\.trac\.wordpress\.org](<https://themes.trac.wordpress.org/browser/mobile-repair-zone/2.5.6/functions.php#L774>)
