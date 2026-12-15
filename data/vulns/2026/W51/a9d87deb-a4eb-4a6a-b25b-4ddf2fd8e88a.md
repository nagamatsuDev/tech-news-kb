---
{
  "uuid": "a9d87deb-a4eb-4a6a-b25b-4ddf2fd8e88a",
  "ids": [
    "CVE-2026-120742"
  ],
  "title": "The AMP for WP – Accelerated Mobile Pages plugin for WordPress is vulnerable to Stored Cross-Site Scripting via the 'comment' parameter i...",
  "summary": "The AMP for WP – Accelerated Mobile Pages plugin for WordPress is vulnerable to Stored Cross-Site Scripting via the 'comment' parameter in all versions up to, and including, 1.1.21 due to insufficient input sanitization and output escaping. This makes it possible for unauthenticated attackers to inject arbitrary web scripts in pages that will execute whenever a user accesses an injected page. Exploitation requires the 'AMP Takeover (Beta)' option to be enabled in the plugin settings (Admin → AMP → Settings → General) for the AMP comment rendering path to be active, and the injected comment must be approved by a moderator before the payload is served to visitors.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120742",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-120742"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/accelerated-mobile-pages/tags/1.1.19/components/comments/comments.php#L77",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/accelerated-mobile-pages/tags/1.1.19/components/comments/comments.php#L89",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/accelerated-mobile-pages/tags/1.1.19/templates/custom-sanitizer.php#L108",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/changeset?reponame=&new=3817785%40accelerated-mobile-pages%2Ftags%2F1.1.22&old=3800000%40accelerated-mobile-pages%2Ftags%2F1.1.21",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://www.wordfence.com/threat-intel/vulnerabilities/id/3bfc4902-e5c9-4d87-80ed-00c6b7bc5d5c?source=cve",
      "host": "www.wordfence.com",
      "label": "www.wordfence.com"
    }
  ],
  "publishedAt": "2026-12-15T12:19:45.117Z",
  "updatedAt": "2026-12-15T15:17:57.380Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# The AMP for WP – Accelerated Mobile Pages plugin for WordPress is vulnerable to Stored Cross\-Site Scripting via the 'comment' parameter i\.\.\.

- **ID**: CVE\-2026\-120742
- **危険度**: High（重要） (CVSS 7.2)
- **言語**: PHP
- **公開**: 2026-12-15

## 原文

The AMP for WP – Accelerated Mobile Pages plugin for WordPress is vulnerable to Stored Cross\-Site Scripting via the 'comment' parameter in all versions up to, and including, 1\.1\.21 due to insufficient input sanitization and output escaping\. This makes it possible for unauthenticated attackers to inject arbitrary web scripts in pages that will execute whenever a user accesses an injected page\. Exploitation requires the 'AMP Takeover \(Beta\)' option to be enabled in the plugin settings \(Admin → AMP → Settings → General\) for the AMP comment rendering path to be active, and the injected comment must be approved by a moderator before the payload is served to visitors\.

## リンク

- [NVD CVE\-2026\-120742](<https://nvd.nist.gov/vuln/detail/CVE-2026-120742>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/accelerated-mobile-pages/tags/1.1.19/components/comments/comments.php#L77>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/accelerated-mobile-pages/tags/1.1.19/components/comments/comments.php#L89>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/accelerated-mobile-pages/tags/1.1.19/templates/custom-sanitizer.php#L108>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/changeset?reponame=&new=3817785%40accelerated-mobile-pages%2Ftags%2F1.1.22&old=3800000%40accelerated-mobile-pages%2Ftags%2F1.1.21>)
- [www\.wordfence\.com](<https://www.wordfence.com/threat-intel/vulnerabilities/id/3bfc4902-e5c9-4d87-80ed-00c6b7bc5d5c?source=cve>)
