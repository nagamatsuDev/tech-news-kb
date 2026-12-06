---
{
  "uuid": "bee81dab-55ff-4c52-a18e-dd1ad00eb19f",
  "ids": [
    "CVE-2026-129331"
  ],
  "title": "The WPLP Cookie Consent – Cookie Banner & Consent Management for GDPR, CCPA & Google Consent Mode plugin for WordPress is vulnerable to S...",
  "summary": "The WPLP Cookie Consent – Cookie Banner & Consent Management for GDPR, CCPA & Google Consent Mode plugin for WordPress is vulnerable to Stored Cross-Site Scripting via the 'form_data[wpl_datarequest_name]' parameter in all versions up to, and including, 4.5.0 due to insufficient input sanitization and output escaping. This makes it possible for unauthenticated attackers to inject arbitrary web scripts in pages that will execute whenever a user accesses an injected page. The injected payload is stored via an unauthenticated AJAX endpoint whose required nonces are both publicly emitted on the plugin's Data Subject Access Request shortcode page, and the script executes in the browser session of any administrator who opens the Compliance Records → Data Requests screen.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129331",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-129331"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/gdpr-cookie-consent/tags/4.5.0/admin/class-gdpr-cookie-consent-admin.php#L1587",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/gdpr-cookie-consent/tags/4.5.0/admin/class-gdpr-cookie-consent-admin.php#L1597",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/gdpr-cookie-consent/tags/4.5.0/admin/data-req/class-wpl-data-req-table.php#L150",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/gdpr-cookie-consent/tags/4.5.0/admin/data-req/class-wpl-data-req-table.php#L165",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/gdpr-cookie-consent/tags/4.5.0/admin/partials/gdpr-cookie-consent-main-admin.php#L634",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-05T10:17:29.143Z",
  "updatedAt": "2026-12-05T15:17:05.920Z",
  "firstSeenAt": "2026-12-06T03:40:46.250Z",
  "week": "2026-W49"
}
---

# The WPLP Cookie Consent – Cookie Banner &amp; Consent Management for GDPR, CCPA &amp; Google Consent Mode plugin for WordPress is vulnerable to S\.\.\.

- **ID**: CVE\-2026\-129331
- **危険度**: High（重要） (CVSS 7.2)
- **言語**: PHP
- **公開**: 2026-12-05

## 原文

The WPLP Cookie Consent – Cookie Banner &amp; Consent Management for GDPR, CCPA &amp; Google Consent Mode plugin for WordPress is vulnerable to Stored Cross\-Site Scripting via the 'form\_data\[wpl\_datarequest\_name\]' parameter in all versions up to, and including, 4\.5\.0 due to insufficient input sanitization and output escaping\. This makes it possible for unauthenticated attackers to inject arbitrary web scripts in pages that will execute whenever a user accesses an injected page\. The injected payload is stored via an unauthenticated AJAX endpoint whose required nonces are both publicly emitted on the plugin's Data Subject Access Request shortcode page, and the script executes in the browser session of any administrator who opens the Compliance Records → Data Requests screen\.

## リンク

- [NVD CVE\-2026\-129331](<https://nvd.nist.gov/vuln/detail/CVE-2026-129331>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/gdpr-cookie-consent/tags/4.5.0/admin/class-gdpr-cookie-consent-admin.php#L1587>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/gdpr-cookie-consent/tags/4.5.0/admin/class-gdpr-cookie-consent-admin.php#L1597>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/gdpr-cookie-consent/tags/4.5.0/admin/data-req/class-wpl-data-req-table.php#L150>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/gdpr-cookie-consent/tags/4.5.0/admin/data-req/class-wpl-data-req-table.php#L165>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/gdpr-cookie-consent/tags/4.5.0/admin/partials/gdpr-cookie-consent-main-admin.php#L634>)
