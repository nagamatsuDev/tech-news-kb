---
{
  "uuid": "faf6b4ee-fd48-4e5b-921b-5b96e22ccdc8",
  "ids": [
    "CVE-2026-149586"
  ],
  "title": "The Groundhogg — AI CRM, Newsletters, and Marketing Automation plugin for WordPress is vulnerable to Authentication Bypass leading to Adm...",
  "summary": "The Groundhogg — AI CRM, Newsletters, and Marketing Automation plugin for WordPress is vulnerable to Authentication Bypass leading to Administrator Account Takeover in all versions up to, and including, 4.14 The vulnerability exists because the `/gh/v4/contacts/{ID}/meta` REST endpoint accepts arbitrary meta keys — including `user_id` — without an allow-list or deny-list, `Contact::handle_special_meta_keys()` does not reserve `user_id` as a protected column name, and the `Base_Object_With_Meta::__get()` fallback causes a `contactmeta` row named `user_id` to override the data-column value when that column is falsy; compounding this, `check_permissions_key()` binds the auto-login permissions key to the contact ID only and performs no WordPress user identity validation, so the key remains valid even after the contact's resolved user changes. This makes it possible for authenticated attackers with the `edit_contacts` capability — satisfied by Groundhogg's built-in `sales_rep`, `marketer`, and `sales_manager` roles — to escalate privileges by taking over an administrator account: the attacker writes a `user_id` contactmeta row pointing to an administrator, triggers an outgoing email containing `{auto_login_url}` to their own inbox to obtain the permissions key, flips the meta to the administrator's ID, then redeems the still-valid key via the `/auto-login/` endpoint, causing `template_redirect` to call `wp_set_auth_cookie` with the administrator's user ID and granting a fully authenticated administrator session. Successful exploitation gives the attacker control of a distinct, already-privileged administrator account; it does not promote the attacker's original account.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149586",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149586"
    },
    {
      "kind": "patch",
      "url": "https://github.com/groundhoggwp/groundhogg/commit/aa7063674b9cf7bc9a869cc05ce3267530a4b838",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14/api/v4/base-object-api.php#L970",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14/includes/classes/base-object-with-meta.php#L71",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14/includes/classes/contact.php#L1584",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14/includes/classes/contact.php#L259",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14/includes/frontend/rewrites.php#L563",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-15T06:20:30.383Z",
  "updatedAt": "2026-12-15T12:20:01.750Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# The Groundhogg — AI CRM, Newsletters, and Marketing Automation plugin for WordPress is vulnerable to Authentication Bypass leading to Adm\.\.\.

- **ID**: CVE\-2026\-149586
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: PHP
- **公開**: 2026-12-15

## 原文

The Groundhogg — AI CRM, Newsletters, and Marketing Automation plugin for WordPress is vulnerable to Authentication Bypass leading to Administrator Account Takeover in all versions up to, and including, 4\.14 The vulnerability exists because the \`/gh/v4/contacts/\{ID\}/meta\` REST endpoint accepts arbitrary meta keys — including \`user\_id\` — without an allow\-list or deny\-list, \`Contact\:\:handle\_special\_meta\_keys\(\)\` does not reserve \`user\_id\` as a protected column name, and the \`Base\_Object\_With\_Meta\:\:\_\_get\(\)\` fallback causes a \`contactmeta\` row named \`user\_id\` to override the data\-column value when that column is falsy; compounding this, \`check\_permissions\_key\(\)\` binds the auto\-login permissions key to the contact ID only and performs no WordPress user identity validation, so the key remains valid even after the contact's resolved user changes\. This makes it possible for authenticated attackers with the \`edit\_contacts\` capability — satisfied by Groundhogg's built\-in \`sales\_rep\`, \`marketer\`, and \`sales\_manager\` roles — to escalate privileges by taking over an administrator account\: the attacker writes a \`user\_id\` contactmeta row pointing to an administrator, triggers an outgoing email containing \`\{auto\_login\_url\}\` to their own inbox to obtain the permissions key, flips the meta to the administrator's ID, then redeems the still\-valid key via the \`/auto\-login/\` endpoint, causing \`template\_redirect\` to call \`wp\_set\_auth\_cookie\` with the administrator's user ID and granting a fully authenticated administrator session\. Successful exploitation gives the attacker control of a distinct, already\-privileged administrator account; it does not promote the attacker's original account\.

## リンク

- [NVD CVE\-2026\-149586](<https://nvd.nist.gov/vuln/detail/CVE-2026-149586>)
- [修正 \(github\.com\)](<https://github.com/groundhoggwp/groundhogg/commit/aa7063674b9cf7bc9a869cc05ce3267530a4b838>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14/api/v4/base-object-api.php#L970>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14/includes/classes/base-object-with-meta.php#L71>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14/includes/classes/contact.php#L1584>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14/includes/classes/contact.php#L259>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14/includes/frontend/rewrites.php#L563>)
