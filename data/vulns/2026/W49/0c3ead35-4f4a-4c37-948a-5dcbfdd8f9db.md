---
{
  "uuid": "0c3ead35-4f4a-4c37-948a-5dcbfdd8f9db",
  "ids": [
    "CVE-2026-111319"
  ],
  "title": "The AForms — Form Builder for Price Calculator & Cost Estimation plugin for WordPress is vulnerable to Stored Cross-Site Scripting via th...",
  "summary": "The AForms — Form Builder for Price Calculator & Cost Estimation plugin for WordPress is vulnerable to Stored Cross-Site Scripting via the 'attrs.<text_attr_id>.name' parameter in all versions up to, and including, 2.2.8 due to insufficient input sanitization and output escaping. This makes it possible for unauthenticated attackers to inject arbitrary web scripts in pages that will execute whenever a user accesses an injected page. The required nonce is publicly emitted via wp_localize_script on any page containing the [aforms-form] shortcode, making it trivially obtainable by any unauthenticated visitor and rendering the nonce check an ineffective barrier.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-111319",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-111319"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/aforms-form-builder-for-price-calculator-cost-estimation/tags/2.2.8/aforms.php#L145",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/aforms-form-builder-for-price-calculator-cost-estimation/tags/2.2.8/src/App/Front/OrderNew.php#L101",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/aforms-form-builder-for-price-calculator-cost-estimation/tags/2.2.8/src/Domain/InputProcessor.php#L584",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/aforms-form-builder-for-price-calculator-cost-estimation/tags/2.2.8/src/Infra/OrderMapper.php#L160",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/aforms-form-builder-for-price-calculator-cost-estimation/tags/2.2.8/src/Shell/Dispatcher.php#L169",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-02T04:17:20.343Z",
  "updatedAt": "2026-12-02T16:17:41.480Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# The AForms — Form Builder for Price Calculator &amp; Cost Estimation plugin for WordPress is vulnerable to Stored Cross\-Site Scripting via th\.\.\.

- **ID**: CVE\-2026\-111319
- **危険度**: High（重要） (CVSS 7.2)
- **言語**: PHP
- **公開**: 2026-12-02

## 原文

The AForms — Form Builder for Price Calculator &amp; Cost Estimation plugin for WordPress is vulnerable to Stored Cross\-Site Scripting via the 'attrs\.&lt;text\_attr\_id&gt;\.name' parameter in all versions up to, and including, 2\.2\.8 due to insufficient input sanitization and output escaping\. This makes it possible for unauthenticated attackers to inject arbitrary web scripts in pages that will execute whenever a user accesses an injected page\. The required nonce is publicly emitted via wp\_localize\_script on any page containing the \[aforms\-form\] shortcode, making it trivially obtainable by any unauthenticated visitor and rendering the nonce check an ineffective barrier\.

## リンク

- [NVD CVE\-2026\-111319](<https://nvd.nist.gov/vuln/detail/CVE-2026-111319>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/aforms-form-builder-for-price-calculator-cost-estimation/tags/2.2.8/aforms.php#L145>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/aforms-form-builder-for-price-calculator-cost-estimation/tags/2.2.8/src/App/Front/OrderNew.php#L101>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/aforms-form-builder-for-price-calculator-cost-estimation/tags/2.2.8/src/Domain/InputProcessor.php#L584>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/aforms-form-builder-for-price-calculator-cost-estimation/tags/2.2.8/src/Infra/OrderMapper.php#L160>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/aforms-form-builder-for-price-calculator-cost-estimation/tags/2.2.8/src/Shell/Dispatcher.php#L169>)
