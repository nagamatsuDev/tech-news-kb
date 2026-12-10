---
{
  "uuid": "b3befac2-1d2a-4baf-bc02-f23700cb8da2",
  "ids": [
    "CVE-2026-144401"
  ],
  "title": "The FireBox – WooCommerce Popup Builder, Exit Intent Popup, Email Optin & Cart Abandonment plugin for WordPress is vulnerable to Remote C...",
  "summary": "The FireBox – WooCommerce Popup Builder, Exit Intent Popup, Email Optin & Cart Abandonment plugin for WordPress is vulnerable to Remote Code Execution in all versions up to, and including, 3.1.18 via the 'meta.firebox_meta.rules[*].rules[*].value (with name='PHP')' parameter parameter. This is due to PHPExecution::isAllowedForCampaign() resolving the firebox_execute_php capability against the campaign's post_author rather than the authenticated user submitting the PHP condition, combined with a bypassable deny-list in the Executer class. This makes it possible for authenticated attackers, with editor-level access and above, to execute code on the server. An Editor-level attacker can exploit this by writing a PHP display condition to any existing administrator-authored campaign via a single authenticated REST request; the payload executes on the next front-end page view, which the attacker can trigger anonymously.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.2,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144401",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-144401"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/firebox/tags/3.1.18/Inc/Core/FB/Box.php#L793",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/firebox/tags/3.1.18/Inc/Core/FB/Meta.php#L421",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/firebox/tags/3.1.18/Inc/Core/Helpers/PHPExecution.php#L54",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/firebox/tags/3.1.18/Inc/Framework/Inc/Base/Conditions/Conditions/PHP.php#L36",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/firebox/tags/3.1.18/Inc/Framework/Inc/Base/Executer.php#L248",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-09T12:17:21.573Z",
  "updatedAt": "2026-12-09T21:41:31.767Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# The FireBox – WooCommerce Popup Builder, Exit Intent Popup, Email Optin &amp; Cart Abandonment plugin for WordPress is vulnerable to Remote C\.\.\.

- **ID**: CVE\-2026\-144401
- **危険度**: High（重要） (CVSS 7.2)
- **言語**: PHP
- **公開**: 2026-12-09

## 原文

The FireBox – WooCommerce Popup Builder, Exit Intent Popup, Email Optin &amp; Cart Abandonment plugin for WordPress is vulnerable to Remote Code Execution in all versions up to, and including, 3\.1\.18 via the 'meta\.firebox\_meta\.rules\[\*\]\.rules\[\*\]\.value \(with name\='PHP'\)' parameter parameter\. This is due to PHPExecution\:\:isAllowedForCampaign\(\) resolving the firebox\_execute\_php capability against the campaign's post\_author rather than the authenticated user submitting the PHP condition, combined with a bypassable deny\-list in the Executer class\. This makes it possible for authenticated attackers, with editor\-level access and above, to execute code on the server\. An Editor\-level attacker can exploit this by writing a PHP display condition to any existing administrator\-authored campaign via a single authenticated REST request; the payload executes on the next front\-end page view, which the attacker can trigger anonymously\.

## リンク

- [NVD CVE\-2026\-144401](<https://nvd.nist.gov/vuln/detail/CVE-2026-144401>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/firebox/tags/3.1.18/Inc/Core/FB/Box.php#L793>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/firebox/tags/3.1.18/Inc/Core/FB/Meta.php#L421>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/firebox/tags/3.1.18/Inc/Core/Helpers/PHPExecution.php#L54>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/firebox/tags/3.1.18/Inc/Framework/Inc/Base/Conditions/Conditions/PHP.php#L36>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/firebox/tags/3.1.18/Inc/Framework/Inc/Base/Executer.php#L248>)
