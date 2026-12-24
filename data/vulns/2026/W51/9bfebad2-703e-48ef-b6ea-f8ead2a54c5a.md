---
{
  "uuid": "9bfebad2-703e-48ef-b6ea-f8ead2a54c5a",
  "ids": [
    "CVE-2026-133408"
  ],
  "title": "The ERP: Complete HR, Accounting & CRM Suite Built for WooCommerce plugin for WordPress is vulnerable to Privilege Escalation via Adminis...",
  "summary": "The ERP: Complete HR, Accounting & CRM Suite Built for WooCommerce plugin for WordPress is vulnerable to Privilege Escalation via Administrator Account Takeover in all versions up to, and including, 2.0.1 The `create_contact` handler registered on the `POST /erp/v1/crm/contacts` REST endpoint performs no ownership or role check on the attacker-supplied `id` parameter — only a bare `erp_crm_add_contact` capability check — and, unlike its `update_contact` counterpart, does not strip `email` from the data passed to `erp_insert_people()`, which performs an upsert that silently loads any existing people record whose `id` matches and resolves that record's linked WordPress user via `wp_parse_args`. This makes it possible for authenticated attackers with CRM Agent-level access (or any role carrying the `erp_crm_add_contact` capability) to overwrite the account email address of any WordPress user tied to an ERP people record — including the site Administrator — via `wp_update_user()`, and then complete WordPress's standard password-reset flow to that attacker-controlled address to fully take over the Administrator account. Note that although the schema marks `id` as readonly, `WP_REST_Request` still surfaces raw JSON body parameters, so the readonly designation provides no actual enforcement barrier. Successful exploitation gives the attacker control of a distinct, already-privileged Administrator account; it does not promote the attacker's original account.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133408",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-133408"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/erp/tags/2.0.0/includes/API/ContactsController.php#L177",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/erp/tags/2.0.0/includes/API/ContactsController.php#L295",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/erp/tags/2.0.0/includes/API/ContactsController.php#L42",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/erp/tags/2.0.0/includes/functions-people.php#L518",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/erp/tags/2.0.0/includes/functions-people.php#L727",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-16T03:17:49.713Z",
  "updatedAt": "2026-12-16T21:21:26.710Z",
  "firstSeenAt": "2026-12-16T10:03:51.754Z",
  "week": "2026-W51",
  "titleJa": "WooCommerceプラグイン用のERP:Complete HR, Accounting & CRM Suiteは、Adminis.com経由でプライベートエスカレーションを行うことができます。",
  "summaryJa": "ERP: 完全なHR, アカウントおよびCRM WooCommerceプラグイン用スイート WordPressは、すべてのバージョンでアカウントの引き継ぎを許可することで、プライバライジングエスカレーション(Privilege Escalation)を脆弱性にします。2.0.1 `POST / erp / v1/crm / contacts' に登録されている`create_contact` ハンドラーは、アタッカーが提供した`id`パラメーターに対して、所有者や役割チェックを実行しません。"
}
---

# WooCommerceプラグイン用のERP\:Complete HR, Accounting &amp; CRM Suiteは、Adminis\.com経由でプライベートエスカレーションを行うことができます。

- **ID**: CVE\-2026\-133408
- **危険度**: High（重要） (CVSS 8.8)
- **言語**: PHP
- **公開**: 2026-12-16

## 概要（機械翻訳）

ERP\: 完全なHR, アカウントおよびCRM WooCommerceプラグイン用スイート WordPressは、すべてのバージョンでアカウントの引き継ぎを許可することで、プライバライジングエスカレーション\(Privilege Escalation\)を脆弱性にします。2\.0\.1 \`POST / erp / v1/crm / contacts' に登録されている\`create\_contact\` ハンドラーは、アタッカーが提供した\`id\`パラメーターに対して、所有者や役割チェックを実行しません。

## 原文

The ERP\: Complete HR, Accounting &amp; CRM Suite Built for WooCommerce plugin for WordPress is vulnerable to Privilege Escalation via Administrator Account Takeover in all versions up to, and including, 2\.0\.1 The \`create\_contact\` handler registered on the \`POST /erp/v1/crm/contacts\` REST endpoint performs no ownership or role check on the attacker\-supplied \`id\` parameter — only a bare \`erp\_crm\_add\_contact\` capability check — and, unlike its \`update\_contact\` counterpart, does not strip \`email\` from the data passed to \`erp\_insert\_people\(\)\`, which performs an upsert that silently loads any existing people record whose \`id\` matches and resolves that record's linked WordPress user via \`wp\_parse\_args\`\. This makes it possible for authenticated attackers with CRM Agent\-level access \(or any role carrying the \`erp\_crm\_add\_contact\` capability\) to overwrite the account email address of any WordPress user tied to an ERP people record — including the site Administrator — via \`wp\_update\_user\(\)\`, and then complete WordPress's standard password\-reset flow to that attacker\-controlled address to fully take over the Administrator account\. Note that although the schema marks \`id\` as readonly, \`WP\_REST\_Request\` still surfaces raw JSON body parameters, so the readonly designation provides no actual enforcement barrier\. Successful exploitation gives the attacker control of a distinct, already\-privileged Administrator account; it does not promote the attacker's original account\.

## リンク

- [NVD CVE\-2026\-133408](<https://nvd.nist.gov/vuln/detail/CVE-2026-133408>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/erp/tags/2.0.0/includes/API/ContactsController.php#L177>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/erp/tags/2.0.0/includes/API/ContactsController.php#L295>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/erp/tags/2.0.0/includes/API/ContactsController.php#L42>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/erp/tags/2.0.0/includes/functions-people.php#L518>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/erp/tags/2.0.0/includes/functions-people.php#L727>)
