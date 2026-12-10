---
{
  "uuid": "3ff1adae-1ce1-4d97-a8e0-09decfa3445d",
  "ids": [
    "CVE-2026-147758"
  ],
  "title": "The FakerPress plugin for WordPress is vulnerable to Media File Deletion in all versions up to, and including, 0.11.0 via the `meta` para...",
  "summary": "The FakerPress plugin for WordPress is vulnerable to Media File Deletion in all versions up to, and including, 0.11.0 via the `meta` parameter of the `fakerpress/v1/attachments/generate` REST API endpoint. The vulnerability exists because the `meta` parameter is typed as a bare `object` with no inner property constraints, causing WordPress's schema sanitizer to pass attacker-chosen keys and values through untouched, while `update_attachment_fields()` iterates those keys without any allowlist check — allowing the WordPress-internal metadata entries `_wp_attached_file` and `_wp_attachment_metadata` to be overwritten with attacker-controlled, path-traversing values via the `raw` meta type. This makes it possible for authenticated attackers, with author-level access and above, to delete files recorded against the poisoned attachment outside the `wp-content/uploads` directory — including `wp-config.php` — because `wp_delete_attachment_files()` derives file paths directly from the attacker-controlled metadata values and passes them to `unlink()` without further validation. The attacker first creates a FakerPress-flagged attachment with a crafted `meta` payload, then triggers deletion either through the plugin's Settings erase feature or directly via `DELETE /wp-json/wp/v2/media/{id}?force=true` against their own attachment, requiring no action from a higher-privileged user.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147758",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-147758"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/fakerpress/tags/0.11.0/src/FakerPress/Module/Attachment.php#L144",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/fakerpress/tags/0.11.0/src/FakerPress/Module/Attachment.php#L430",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/fakerpress/tags/0.11.0/src/FakerPress/Module/Attachment.php#L725",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/fakerpress/tags/0.11.0/src/FakerPress/Module/Meta.php#L219",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/fakerpress/tags/0.11.0/src/FakerPress/Provider/WP_Meta.php#L664",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-10T05:19:52.877Z",
  "updatedAt": "2026-12-10T05:19:53.047Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# The FakerPress plugin for WordPress is vulnerable to Media File Deletion in all versions up to, and including, 0\.11\.0 via the \`meta\` para\.\.\.

- **ID**: CVE\-2026\-147758
- **危険度**: High（重要） (CVSS 8.1)
- **言語**: PHP
- **公開**: 2026-12-10

## 原文

The FakerPress plugin for WordPress is vulnerable to Media File Deletion in all versions up to, and including, 0\.11\.0 via the \`meta\` parameter of the \`fakerpress/v1/attachments/generate\` REST API endpoint\. The vulnerability exists because the \`meta\` parameter is typed as a bare \`object\` with no inner property constraints, causing WordPress's schema sanitizer to pass attacker\-chosen keys and values through untouched, while \`update\_attachment\_fields\(\)\` iterates those keys without any allowlist check — allowing the WordPress\-internal metadata entries \`\_wp\_attached\_file\` and \`\_wp\_attachment\_metadata\` to be overwritten with attacker\-controlled, path\-traversing values via the \`raw\` meta type\. This makes it possible for authenticated attackers, with author\-level access and above, to delete files recorded against the poisoned attachment outside the \`wp\-content/uploads\` directory — including \`wp\-config\.php\` — because \`wp\_delete\_attachment\_files\(\)\` derives file paths directly from the attacker\-controlled metadata values and passes them to \`unlink\(\)\` without further validation\. The attacker first creates a FakerPress\-flagged attachment with a crafted \`meta\` payload, then triggers deletion either through the plugin's Settings erase feature or directly via \`DELETE /wp\-json/wp/v2/media/\{id\}?force\=true\` against their own attachment, requiring no action from a higher\-privileged user\.

## リンク

- [NVD CVE\-2026\-147758](<https://nvd.nist.gov/vuln/detail/CVE-2026-147758>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/fakerpress/tags/0.11.0/src/FakerPress/Module/Attachment.php#L144>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/fakerpress/tags/0.11.0/src/FakerPress/Module/Attachment.php#L430>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/fakerpress/tags/0.11.0/src/FakerPress/Module/Attachment.php#L725>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/fakerpress/tags/0.11.0/src/FakerPress/Module/Meta.php#L219>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/fakerpress/tags/0.11.0/src/FakerPress/Provider/WP_Meta.php#L664>)
