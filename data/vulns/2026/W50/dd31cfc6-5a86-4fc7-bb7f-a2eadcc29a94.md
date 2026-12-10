---
{
  "uuid": "dd31cfc6-5a86-4fc7-bb7f-a2eadcc29a94",
  "ids": [
    "CVE-2026-137275"
  ],
  "title": "The ACF Frontend Admin by DynamiApps plugin for WordPress is vulnerable to Privilege Escalation in all versions up to, and including, 3.3...",
  "summary": "The ACF Frontend Admin by DynamiApps plugin for WordPress is vulnerable to Privilege Escalation in all versions up to, and including, 3.30.4 The vulnerability exists because the `_acf_objects` form-state parameter is encrypted with AES-256-CBC but carries no MAC, and the unauthenticated `wp_ajax_nopriv_frontend_admin/forms/add_form` endpoint (handled by `ajax_add_form()`) encrypts a visitor-controlled value into a fresh token — supplying the known plaintext needed to forge an arbitrary token via CBC bit-flipping — while `PermissionsTab::conditions_logic` in `permissions.php` short-circuits before the `frontend_admin/special_permissions` filter is applied for default-visibility Gutenberg form blocks, ensuring that `ActionPost::conditions_logic` (the sole location calling `current_user_can('edit_post', $post_id)`) is never reached and `save_post` / `wp_update_post()` execute without any capability check. This allows an unauthenticated attacker to overwrite any existing post — including the plugin's own `admin_form` and `acf-field` posts that store classic form configuration — and thereby rewrite a classic form into a public user-registration form with the \"Assign Privileged User Roles\" special permission enabled, ultimately creating an Administrator-level account and achieving full site takeover. Exploitation requires that at least one Frontend Admin form block exists on a public page at its default visibility (the plugin's own form block ships in exactly this state) and at least one classic `admin_form` post exists on the site; a standalone script can complete the full unauthenticated-to-Administrator chain in seconds. Successful exploitation causes the attacker's own account to receive the complete administrator role.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137275",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-137275"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.30.4/main/frontend/forms/actions/post.php#L1181",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.30.4/main/frontend/forms/classes/display.php#L1785",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.30.4/main/frontend/forms/classes/display.php#L25",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.30.4/main/frontend/forms/classes/permissions.php#L39",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.30.4/main/helpers.php#L995",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-09T12:17:15.830Z",
  "updatedAt": "2026-12-09T21:41:28.003Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# The ACF Frontend Admin by DynamiApps plugin for WordPress is vulnerable to Privilege Escalation in all versions up to, and including, 3\.3\.\.\.

- **ID**: CVE\-2026\-137275
- **危険度**: High（重要） (CVSS 8.1)
- **言語**: PHP
- **公開**: 2026-12-09

## 原文

The ACF Frontend Admin by DynamiApps plugin for WordPress is vulnerable to Privilege Escalation in all versions up to, and including, 3\.30\.4 The vulnerability exists because the \`\_acf\_objects\` form\-state parameter is encrypted with AES\-256\-CBC but carries no MAC, and the unauthenticated \`wp\_ajax\_nopriv\_frontend\_admin/forms/add\_form\` endpoint \(handled by \`ajax\_add\_form\(\)\`\) encrypts a visitor\-controlled value into a fresh token — supplying the known plaintext needed to forge an arbitrary token via CBC bit\-flipping — while \`PermissionsTab\:\:conditions\_logic\` in \`permissions\.php\` short\-circuits before the \`frontend\_admin/special\_permissions\` filter is applied for default\-visibility Gutenberg form blocks, ensuring that \`ActionPost\:\:conditions\_logic\` \(the sole location calling \`current\_user\_can\('edit\_post', \$post\_id\)\`\) is never reached and \`save\_post\` / \`wp\_update\_post\(\)\` execute without any capability check\. This allows an unauthenticated attacker to overwrite any existing post — including the plugin's own \`admin\_form\` and \`acf\-field\` posts that store classic form configuration — and thereby rewrite a classic form into a public user\-registration form with the "Assign Privileged User Roles" special permission enabled, ultimately creating an Administrator\-level account and achieving full site takeover\. Exploitation requires that at least one Frontend Admin form block exists on a public page at its default visibility \(the plugin's own form block ships in exactly this state\) and at least one classic \`admin\_form\` post exists on the site; a standalone script can complete the full unauthenticated\-to\-Administrator chain in seconds\. Successful exploitation causes the attacker's own account to receive the complete administrator role\.

## リンク

- [NVD CVE\-2026\-137275](<https://nvd.nist.gov/vuln/detail/CVE-2026-137275>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.30.4/main/frontend/forms/actions/post.php#L1181>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.30.4/main/frontend/forms/classes/display.php#L1785>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.30.4/main/frontend/forms/classes/display.php#L25>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.30.4/main/frontend/forms/classes/permissions.php#L39>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.30.4/main/helpers.php#L995>)
