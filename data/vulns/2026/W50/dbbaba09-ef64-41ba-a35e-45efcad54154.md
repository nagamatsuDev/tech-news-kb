---
{
  "uuid": "dbbaba09-ef64-41ba-a35e-45efcad54154",
  "ids": [
    "CVE-2026-148824"
  ],
  "title": "The AliNext – AliExpress Dropshipping Plugin for WooCommerce plugin for WordPress is vulnerable to Local File Inclusion in all versions u...",
  "summary": "The AliNext – AliExpress Dropshipping Plugin for WooCommerce plugin for WordPress is vulnerable to Local File Inclusion in all versions up to, and including, 3.7.6 via the 'controller' parameter parameter. This makes it possible for unauthenticated attackers to include and execute arbitrary .php files on the server, allowing the execution of any PHP code in those files. This can be used to bypass access controls, obtain sensitive data, or achieve code execution in cases where .php file types can be uploaded and included. The vulnerable core/info endpoint is reachable without authentication because the dispatcher is registered on the public template_redirect hook and the core controller is enabled by default on all installations, requiring no special configuration to exploit.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-148824",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-148824"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/ali2woo-lite/trunk/includes/libs/json_api/controllers/core.php#L63",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/ali2woo-lite/trunk/includes/libs/json_api/controllers/core.php#L72",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/ali2woo-lite/trunk/includes/libs/json_api/singletons/api.php#L421",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/ali2woo-lite/trunk/includes/libs/json_api/singletons/api.php#L442",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/ali2woo-lite/trunk/includes/libs/json_api/singletons/query.php#L28",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-12T04:17:29.680Z",
  "updatedAt": "2026-12-12T04:17:29.840Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# The AliNext – AliExpress Dropshipping Plugin for WooCommerce plugin for WordPress is vulnerable to Local File Inclusion in all versions u\.\.\.

- **ID**: CVE\-2026\-148824
- **危険度**: High（重要） (CVSS 8.1)
- **言語**: PHP
- **公開**: 2026-12-12

## 原文

The AliNext – AliExpress Dropshipping Plugin for WooCommerce plugin for WordPress is vulnerable to Local File Inclusion in all versions up to, and including, 3\.7\.6 via the 'controller' parameter parameter\. This makes it possible for unauthenticated attackers to include and execute arbitrary \.php files on the server, allowing the execution of any PHP code in those files\. This can be used to bypass access controls, obtain sensitive data, or achieve code execution in cases where \.php file types can be uploaded and included\. The vulnerable core/info endpoint is reachable without authentication because the dispatcher is registered on the public template\_redirect hook and the core controller is enabled by default on all installations, requiring no special configuration to exploit\.

## リンク

- [NVD CVE\-2026\-148824](<https://nvd.nist.gov/vuln/detail/CVE-2026-148824>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/ali2woo-lite/trunk/includes/libs/json_api/controllers/core.php#L63>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/ali2woo-lite/trunk/includes/libs/json_api/controllers/core.php#L72>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/ali2woo-lite/trunk/includes/libs/json_api/singletons/api.php#L421>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/ali2woo-lite/trunk/includes/libs/json_api/singletons/api.php#L442>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/ali2woo-lite/trunk/includes/libs/json_api/singletons/query.php#L28>)
