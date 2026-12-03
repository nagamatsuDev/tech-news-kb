---
{
  "uuid": "c9fcf58f-5bcc-412f-bf87-fd662ebe5ba1",
  "ids": [
    "CVE-2026-142696"
  ],
  "title": "A vulnerability was determined in Textpattern CMS up to 4.9.1.",
  "summary": "A vulnerability was determined in Textpattern CMS up to 4.9.1. Affected by this vulnerability is the function file_download of the file textpattern/vendors/Textpattern/Tag/Syntax/File.php of the component File Download Tag. Executing a manipulation of the argument sort can lead to sql injection. The attack may be performed from remote. The exploit has been publicly disclosed and may be utilized. Upgrading to version 4.9.2 addresses this issue. It is suggested to upgrade the affected component.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142696",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142696"
    },
    {
      "kind": "reference",
      "url": "https://drive.google.com/file/d/1Q9LuMrgdY_nvH47fwFtZJ_bEGUEXaALm/view?usp=sharing",
      "host": "drive.google.com",
      "label": "drive.google.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/textpattern/textpattern/releases/tag/4.9.2",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-142696",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1071147",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/448229",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-12-03T06:17:59.400Z",
  "updatedAt": "2026-12-03T16:18:02.883Z",
  "firstSeenAt": "2026-12-03T21:58:32.658Z",
  "week": "2026-W49"
}
---

# A vulnerability was determined in Textpattern CMS up to 4\.9\.1\.

- **ID**: CVE\-2026\-142696
- **危険度**: High（重要） (CVSS 7.3)
- **言語**: PHP
- **公開**: 2026-12-03

## 原文

A vulnerability was determined in Textpattern CMS up to 4\.9\.1\. Affected by this vulnerability is the function file\_download of the file textpattern/vendors/Textpattern/Tag/Syntax/File\.php of the component File Download Tag\. Executing a manipulation of the argument sort can lead to sql injection\. The attack may be performed from remote\. The exploit has been publicly disclosed and may be utilized\. Upgrading to version 4\.9\.2 addresses this issue\. It is suggested to upgrade the affected component\.

## リンク

- [NVD CVE\-2026\-142696](<https://nvd.nist.gov/vuln/detail/CVE-2026-142696>)
- [drive\.google\.com](<https://drive.google.com/file/d/1Q9LuMrgdY_nvH47fwFtZJ_bEGUEXaALm/view?usp=sharing>)
- [github\.com](<https://github.com/textpattern/textpattern/releases/tag/4.9.2>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-142696>)
- [vuldb\.com](<https://vuldb.com/submit/1071147>)
- [vuldb\.com](<https://vuldb.com/vuln/448229>)
