---
{
  "uuid": "c4dc4ea6-d8ce-428b-ab6a-e6f7cf3d5a8f",
  "ids": [
    "CVE-2026-142509"
  ],
  "title": "The InPost PL plugin for WordPress is vulnerable to Stored Cross-Site Scripting via the 'extensions.inpost.inpost-parcel-locker-id (Store...",
  "summary": "The InPost PL plugin for WordPress is vulnerable to Stored Cross-Site Scripting via the 'extensions.inpost.inpost-parcel-locker-id (Store API) / parcel_machine_id (classic)' parameter in all versions up to, and including, 2.0.1 due to insufficient input sanitization and output escaping. This makes it possible for unauthenticated attackers to inject arbitrary web scripts in pages that will execute whenever a user accesses an injected page. The nopriv AJAX endpoint is accessible to unauthenticated attackers because the required nonce (easypack_nonce) is emitted into page HTML for every guest via wp_localize_script, and the only remaining gate — an order key check — is trivially satisfied by an attacker operating on their own guest order. Exploitation by unauthenticated attackers requires that the classic (non-blocks) WooCommerce checkout is the active checkout surface. On a default installation, where that is not configured, the vulnerability requires attackers with subscriber-level access and above.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.2,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:L/I:L/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142509",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142509"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/inpost-for-woocommerce/",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/inpost-for-woocommerce/tags/2.0.1/src/InspireLabs/WoocommerceInpost/EasyPack.php#L1069",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/inpost-for-woocommerce/tags/2.0.1/src/InspireLabs/WoocommerceInpost/EasyPack.php#L1291",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/inpost-for-woocommerce/tags/2.0.1/src/InspireLabs/WoocommerceInpost/EasyPack.php#L1920",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/inpost-for-woocommerce/tags/2.0.1/src/InspireLabs/WoocommerceInpost/EasyPack_AJAX.php#L51",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-05T10:17:34.590Z",
  "updatedAt": "2026-12-05T15:17:32.390Z",
  "firstSeenAt": "2026-12-06T03:40:46.250Z",
  "week": "2026-W49"
}
---

# The InPost PL plugin for WordPress is vulnerable to Stored Cross\-Site Scripting via the 'extensions\.inpost\.inpost\-parcel\-locker\-id \(Store\.\.\.

- **ID**: CVE\-2026\-142509
- **危険度**: High（重要） (CVSS 7.2)
- **言語**: PHP
- **公開**: 2026-12-05

## 原文

The InPost PL plugin for WordPress is vulnerable to Stored Cross\-Site Scripting via the 'extensions\.inpost\.inpost\-parcel\-locker\-id \(Store API\) / parcel\_machine\_id \(classic\)' parameter in all versions up to, and including, 2\.0\.1 due to insufficient input sanitization and output escaping\. This makes it possible for unauthenticated attackers to inject arbitrary web scripts in pages that will execute whenever a user accesses an injected page\. The nopriv AJAX endpoint is accessible to unauthenticated attackers because the required nonce \(easypack\_nonce\) is emitted into page HTML for every guest via wp\_localize\_script, and the only remaining gate — an order key check — is trivially satisfied by an attacker operating on their own guest order\. Exploitation by unauthenticated attackers requires that the classic \(non\-blocks\) WooCommerce checkout is the active checkout surface\. On a default installation, where that is not configured, the vulnerability requires attackers with subscriber\-level access and above\.

## リンク

- [NVD CVE\-2026\-142509](<https://nvd.nist.gov/vuln/detail/CVE-2026-142509>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/inpost-for-woocommerce/>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/inpost-for-woocommerce/tags/2.0.1/src/InspireLabs/WoocommerceInpost/EasyPack.php#L1069>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/inpost-for-woocommerce/tags/2.0.1/src/InspireLabs/WoocommerceInpost/EasyPack.php#L1291>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/inpost-for-woocommerce/tags/2.0.1/src/InspireLabs/WoocommerceInpost/EasyPack.php#L1920>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/inpost-for-woocommerce/tags/2.0.1/src/InspireLabs/WoocommerceInpost/EasyPack_AJAX.php#L51>)
