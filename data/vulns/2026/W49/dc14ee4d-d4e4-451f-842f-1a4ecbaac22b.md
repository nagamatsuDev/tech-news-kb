---
{
  "uuid": "dc14ee4d-d4e4-451f-842f-1a4ecbaac22b",
  "ids": [
    "CVE-2026-135643"
  ],
  "title": "The Video Gallery – Vimeo and YouTube Gallery plugin for WordPress is vulnerable to time-based SQL Injection via the 'HTTP_CLIENT_IP (fal...",
  "summary": "The Video Gallery – Vimeo and YouTube Gallery plugin for WordPress is vulnerable to time-based SQL Injection via the 'HTTP_CLIENT_IP (fallback HTTP_X_FORWARDED_FOR)' parameter in all versions up to, and including, 1.1.7 due to insufficient escaping on the user supplied parameter and lack of sufficient preparation on the existing SQL query. This makes it possible for unauthenticated attackers to append additional SQL queries into already existing queries that can be used to extract sensitive information from the database. The vulnerable INSERT branch is only reached when the supplied IP address and video ID combination has not been previously recorded; an attacker can trivially satisfy this condition by supplying a novel header value.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135643",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-135643"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/smart-grid-gallery/tags/1.1.7/includes/functions/parameters.php#L408",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/smart-grid-gallery/tags/1.1.7/includes/view/class-ajax-call.php#L35",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/smart-grid-gallery/tags/1.1.7/includes/view/class-ajax-call.php#L623",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://www.wordfence.com/threat-intel/vulnerabilities/id/50d69bfe-edd2-415f-a598-7e1d191c2a07?source=cve",
      "host": "www.wordfence.com",
      "label": "www.wordfence.com"
    }
  ],
  "publishedAt": "2026-12-02T04:17:22.020Z",
  "updatedAt": "2026-12-02T04:17:22.147Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# The Video Gallery – Vimeo and YouTube Gallery plugin for WordPress is vulnerable to time\-based SQL Injection via the 'HTTP\_CLIENT\_IP \(fal\.\.\.

- **ID**: CVE\-2026\-135643
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: PHP
- **公開**: 2026-12-02

## 原文

The Video Gallery – Vimeo and YouTube Gallery plugin for WordPress is vulnerable to time\-based SQL Injection via the 'HTTP\_CLIENT\_IP \(fallback HTTP\_X\_FORWARDED\_FOR\)' parameter in all versions up to, and including, 1\.1\.7 due to insufficient escaping on the user supplied parameter and lack of sufficient preparation on the existing SQL query\. This makes it possible for unauthenticated attackers to append additional SQL queries into already existing queries that can be used to extract sensitive information from the database\. The vulnerable INSERT branch is only reached when the supplied IP address and video ID combination has not been previously recorded; an attacker can trivially satisfy this condition by supplying a novel header value\.

## リンク

- [NVD CVE\-2026\-135643](<https://nvd.nist.gov/vuln/detail/CVE-2026-135643>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/smart-grid-gallery/tags/1.1.7/includes/functions/parameters.php#L408>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/smart-grid-gallery/tags/1.1.7/includes/view/class-ajax-call.php#L35>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/smart-grid-gallery/tags/1.1.7/includes/view/class-ajax-call.php#L623>)
- [www\.wordfence\.com](<https://www.wordfence.com/threat-intel/vulnerabilities/id/50d69bfe-edd2-415f-a598-7e1d191c2a07?source=cve>)
