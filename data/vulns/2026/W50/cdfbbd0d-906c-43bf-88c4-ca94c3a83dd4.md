---
{
  "uuid": "cdfbbd0d-906c-43bf-88c4-ca94c3a83dd4",
  "ids": [
    "CVE-2026-107628"
  ],
  "title": "The Social Feed Gallery plugin for WordPress is vulnerable to Stored Cross-Site Scripting via the 'caption (Instagram Graph API field)' p...",
  "summary": "The Social Feed Gallery plugin for WordPress is vulnerable to Stored Cross-Site Scripting via the 'caption (Instagram Graph API field)' parameter in all versions up to, and including, 5.0.14 due to insufficient input sanitization and output escaping. This makes it possible for unauthenticated attackers to inject arbitrary web scripts in pages that will execute whenever a user accesses an injected page. This requires the attacker to control an Instagram account whose caption reaches the target site's feed — practical for public hashtag feeds (by posting with the tracked hashtag) or tagged feeds (by tagging the connected business account).",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-107628",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-107628"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/insta-gallery/tags/5.0.10/build/frontend/js/index.js#L2",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/insta-gallery/tags/5.0.10/lib/api/fetch/business/hashtag-media/class-get.php#L145",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/insta-gallery/tags/5.0.10/lib/api/fetch/business/user-media/class-get.php#L143",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/insta-gallery/tags/5.0.10/lib/api/fetch/personal/user-media/class-get.php#L142",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/insta-gallery/tags/5.0.10/lib/api/rest/endpoints/frontend/class-base.php#L57",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-10T07:17:57.160Z",
  "updatedAt": "2026-12-10T07:17:57.320Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# The Social Feed Gallery plugin for WordPress is vulnerable to Stored Cross\-Site Scripting via the 'caption \(Instagram Graph API field\)' p\.\.\.

- **ID**: CVE\-2026\-107628
- **危険度**: High（重要） (CVSS 7.2)
- **言語**: PHP
- **公開**: 2026-12-10

## 原文

The Social Feed Gallery plugin for WordPress is vulnerable to Stored Cross\-Site Scripting via the 'caption \(Instagram Graph API field\)' parameter in all versions up to, and including, 5\.0\.14 due to insufficient input sanitization and output escaping\. This makes it possible for unauthenticated attackers to inject arbitrary web scripts in pages that will execute whenever a user accesses an injected page\. This requires the attacker to control an Instagram account whose caption reaches the target site's feed — practical for public hashtag feeds \(by posting with the tracked hashtag\) or tagged feeds \(by tagging the connected business account\)\.

## リンク

- [NVD CVE\-2026\-107628](<https://nvd.nist.gov/vuln/detail/CVE-2026-107628>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/insta-gallery/tags/5.0.10/build/frontend/js/index.js#L2>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/insta-gallery/tags/5.0.10/lib/api/fetch/business/hashtag-media/class-get.php#L145>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/insta-gallery/tags/5.0.10/lib/api/fetch/business/user-media/class-get.php#L143>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/insta-gallery/tags/5.0.10/lib/api/fetch/personal/user-media/class-get.php#L142>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/insta-gallery/tags/5.0.10/lib/api/rest/endpoints/frontend/class-base.php#L57>)
