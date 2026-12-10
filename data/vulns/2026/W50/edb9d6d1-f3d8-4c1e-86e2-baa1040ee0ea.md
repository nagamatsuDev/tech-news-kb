---
{
  "uuid": "edb9d6d1-f3d8-4c1e-86e2-baa1040ee0ea",
  "ids": [
    "CVE-2026-119633"
  ],
  "title": "The BackWPup – WordPress Backup & Restore Plugin plugin for WordPress is vulnerable to Remote Code Execution in all versions up to, and i...",
  "summary": "The BackWPup – WordPress Backup & Restore Plugin plugin for WordPress is vulnerable to Remote Code Execution in all versions up to, and including, 5.7.8 via the replaceValue function. This is due to insufficient serialized-string length repair in replaceValue() allowing a length desync when a crafted string boundary causes the regex capture to be truncated, skipping the length-fix branch while str_replace still grows the stored bytes. This makes it possible for authenticated attackers, with subscriber-level access and above, to execute code on the server. Exploitation requires a Subscriber-level (or higher) attacker to first log in with a crafted User-Agent header to store attacker-controlled bytes in their own session_tokens usermeta, and subsequently requires an Administrator to perform a backup restore with the Migrate URL feature enabled.",
  "translation": "none",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-119633",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-119633"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/backwpup/tags/5.7.7/src/Infrastructure/Restore/TemplateLoader.php#L101",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/backwpup/tags/5.7.7/vendor/guzzlehttp/guzzle/src/Cookie/FileCookieJar.php#L45",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/backwpup/tags/5.7.7/vendor/inpsyde/backwpup-restore-shared/src/AjaxHandler.php#L474",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/backwpup/tags/5.7.7/vendor/inpsyde/backwpup-restore-shared/src/AjaxHandler.php#L493",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/backwpup/tags/5.7.7/vendor/inpsyde/backwpup-restore-shared/src/AjaxHandler.php#L65",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-09T07:19:16.420Z",
  "updatedAt": "2026-12-09T20:22:33.987Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# The BackWPup – WordPress Backup &amp; Restore Plugin plugin for WordPress is vulnerable to Remote Code Execution in all versions up to, and i\.\.\.

- **ID**: CVE\-2026\-119633
- **危険度**: High（重要） (CVSS 8.8)
- **言語**: PHP
- **公開**: 2026-12-09

## 原文

The BackWPup – WordPress Backup &amp; Restore Plugin plugin for WordPress is vulnerable to Remote Code Execution in all versions up to, and including, 5\.7\.8 via the replaceValue function\. This is due to insufficient serialized\-string length repair in replaceValue\(\) allowing a length desync when a crafted string boundary causes the regex capture to be truncated, skipping the length\-fix branch while str\_replace still grows the stored bytes\. This makes it possible for authenticated attackers, with subscriber\-level access and above, to execute code on the server\. Exploitation requires a Subscriber\-level \(or higher\) attacker to first log in with a crafted User\-Agent header to store attacker\-controlled bytes in their own session\_tokens usermeta, and subsequently requires an Administrator to perform a backup restore with the Migrate URL feature enabled\.

## リンク

- [NVD CVE\-2026\-119633](<https://nvd.nist.gov/vuln/detail/CVE-2026-119633>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/backwpup/tags/5.7.7/src/Infrastructure/Restore/TemplateLoader.php#L101>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/backwpup/tags/5.7.7/vendor/guzzlehttp/guzzle/src/Cookie/FileCookieJar.php#L45>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/backwpup/tags/5.7.7/vendor/inpsyde/backwpup-restore-shared/src/AjaxHandler.php#L474>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/backwpup/tags/5.7.7/vendor/inpsyde/backwpup-restore-shared/src/AjaxHandler.php#L493>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/backwpup/tags/5.7.7/vendor/inpsyde/backwpup-restore-shared/src/AjaxHandler.php#L65>)
