---
{
  "uuid": "d67c50ad-5e24-4d38-aafb-ffc56eca432f",
  "ids": [
    "CVE-2026-158552"
  ],
  "title": "A vulnerability has been found in Xorux LPAR2RRD up to 8.07.",
  "summary": "A vulnerability has been found in Xorux LPAR2RRD up to 8.07. This vulnerability affects unknown code of the file /lpar2rrd-cgi/upgrade.sh of the component Upgrade Handler. The manipulation of the argument upgfile leads to download of code without integrity check. The attack can be initiated remotely. The exploit has been disclosed to the public and may be used. Upgrading to version 8.08 is able to resolve this issue. You should upgrade the affected component.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L",
  "os": [],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-158552",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-158552"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Jaquelinedops/PoC-Xorux-RCE-8.0.7",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://lpar2rrd.com/download.php",
      "host": "lpar2rrd.com",
      "label": "lpar2rrd.com"
    },
    {
      "kind": "reference",
      "url": "https://lpar2rrd.com/note800.php",
      "host": "lpar2rrd.com",
      "label": "lpar2rrd.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-158552",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1153979",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-12-23T19:18:24.233Z",
  "updatedAt": "2026-12-23T19:18:24.517Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# A vulnerability has been found in Xorux LPAR2RRD up to 8\.07\.

- **ID**: CVE\-2026\-158552
- **危険度**: High（重要） (CVSS 7.3)
- **公開**: 2026-12-23

## 原文

A vulnerability has been found in Xorux LPAR2RRD up to 8\.07\. This vulnerability affects unknown code of the file /lpar2rrd\-cgi/upgrade\.sh of the component Upgrade Handler\. The manipulation of the argument upgfile leads to download of code without integrity check\. The attack can be initiated remotely\. The exploit has been disclosed to the public and may be used\. Upgrading to version 8\.08 is able to resolve this issue\. You should upgrade the affected component\.

## リンク

- [NVD CVE\-2026\-158552](<https://nvd.nist.gov/vuln/detail/CVE-2026-158552>)
- [github\.com](<https://github.com/Jaquelinedops/PoC-Xorux-RCE-8.0.7>)
- [lpar2rrd\.com](<https://lpar2rrd.com/download.php>)
- [lpar2rrd\.com](<https://lpar2rrd.com/note800.php>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-158552>)
- [vuldb\.com](<https://vuldb.com/submit/1153979>)
