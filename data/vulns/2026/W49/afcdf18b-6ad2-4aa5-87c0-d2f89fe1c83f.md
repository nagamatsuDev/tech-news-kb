---
{
  "uuid": "afcdf18b-6ad2-4aa5-87c0-d2f89fe1c83f",
  "ids": [
    "CVE-2026-131841"
  ],
  "title": "The Blog Floating Button plugin for WordPress is vulnerable to time-based SQL Injection via the 'data (array keys)' parameter in all vers...",
  "summary": "The Blog Floating Button plugin for WordPress is vulnerable to time-based SQL Injection via the 'data (array keys)' parameter in all versions up to, and including, 1.4.21 due to insufficient escaping on the user supplied parameter and lack of sufficient preparation on the existing SQL query. This makes it possible for unauthenticated attackers to append additional SQL queries into already existing queries that can be used to extract sensitive information from the database. The REST route bfb/api/bfb_write_log is registered with a permission_callback of __return_true, making it fully accessible to unauthenticated visitors without any nonce or capability check.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-131841",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-131841"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/blog-floating-button/tags/1.4.21/function.php#L326",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/blog-floating-button/tags/1.4.21/function.php#L364",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/blog-floating-button/tags/1.4.21/function.php#L370",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/blog-floating-button/tags/1.4.21/tracking.php#L32",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://www.wordfence.com/threat-intel/vulnerabilities/id/0fe59a4c-8dc0-4e16-9298-feae7d1bdb7d?source=cve",
      "host": "www.wordfence.com",
      "label": "www.wordfence.com"
    }
  ],
  "publishedAt": "2026-12-02T04:17:21.467Z",
  "updatedAt": "2026-12-02T14:17:12.010Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# The Blog Floating Button plugin for WordPress is vulnerable to time\-based SQL Injection via the 'data \(array keys\)' parameter in all vers\.\.\.

- **ID**: CVE\-2026\-131841
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: PHP
- **公開**: 2026-12-02

## 原文

The Blog Floating Button plugin for WordPress is vulnerable to time\-based SQL Injection via the 'data \(array keys\)' parameter in all versions up to, and including, 1\.4\.21 due to insufficient escaping on the user supplied parameter and lack of sufficient preparation on the existing SQL query\. This makes it possible for unauthenticated attackers to append additional SQL queries into already existing queries that can be used to extract sensitive information from the database\. The REST route bfb/api/bfb\_write\_log is registered with a permission\_callback of \_\_return\_true, making it fully accessible to unauthenticated visitors without any nonce or capability check\.

## リンク

- [NVD CVE\-2026\-131841](<https://nvd.nist.gov/vuln/detail/CVE-2026-131841>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/blog-floating-button/tags/1.4.21/function.php#L326>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/blog-floating-button/tags/1.4.21/function.php#L364>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/blog-floating-button/tags/1.4.21/function.php#L370>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/blog-floating-button/tags/1.4.21/tracking.php#L32>)
- [www\.wordfence\.com](<https://www.wordfence.com/threat-intel/vulnerabilities/id/0fe59a4c-8dc0-4e16-9298-feae7d1bdb7d?source=cve>)
