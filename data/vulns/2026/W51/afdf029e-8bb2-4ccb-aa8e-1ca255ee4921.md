---
{
  "uuid": "afdf029e-8bb2-4ccb-aa8e-1ca255ee4921",
  "ids": [
    "CVE-2026-151635"
  ],
  "title": "The Groundhogg — AI CRM, Newsletters, and Marketing Automation plugin for WordPress is vulnerable to Local File Inclusion in all versions...",
  "summary": "The Groundhogg — AI CRM, Newsletters, and Marketing Automation plugin for WordPress is vulnerable to Local File Inclusion in all versions up to, and including, 4.14.1 via the 'meta.template' parameter parameter. This makes it possible for authenticated attackers, with custom-level access and above, to include and execute arbitrary .php files on the server, allowing the execution of any PHP code in those files. This can be used to bypass access controls, obtain sensitive data, or achieve code execution in cases where .php file types can be uploaded and included.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151635",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151635"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14.1/api/v4/emails-api.php#L423",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14.1/includes/classes/email.php#L1263",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14.1/includes/classes/email.php#L1872",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14.1/includes/lib/gamajo-template-loader.php#L254",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/changeset/3868335/groundhogg",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-15T10:20:06.650Z",
  "updatedAt": "2026-12-15T12:20:19.993Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# The Groundhogg — AI CRM, Newsletters, and Marketing Automation plugin for WordPress is vulnerable to Local File Inclusion in all versions\.\.\.

- **ID**: CVE\-2026\-151635
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: PHP
- **公開**: 2026-12-15

## 原文

The Groundhogg — AI CRM, Newsletters, and Marketing Automation plugin for WordPress is vulnerable to Local File Inclusion in all versions up to, and including, 4\.14\.1 via the 'meta\.template' parameter parameter\. This makes it possible for authenticated attackers, with custom\-level access and above, to include and execute arbitrary \.php files on the server, allowing the execution of any PHP code in those files\. This can be used to bypass access controls, obtain sensitive data, or achieve code execution in cases where \.php file types can be uploaded and included\.

## リンク

- [NVD CVE\-2026\-151635](<https://nvd.nist.gov/vuln/detail/CVE-2026-151635>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14.1/api/v4/emails-api.php#L423>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14.1/includes/classes/email.php#L1263>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14.1/includes/classes/email.php#L1872>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/groundhogg/tags/4.14.1/includes/lib/gamajo-template-loader.php#L254>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/changeset/3868335/groundhogg>)
