---
{
  "uuid": "3cea3b8a-9b9f-4a9f-aabe-2f23b94a1ff2",
  "ids": [
    "CVE-2026-150531"
  ],
  "title": "Apache Traffic Server can overflow a stack buffer when caching an oversized OCSP response with OCSP stapling enabled.",
  "summary": "Apache Traffic Server can overflow a stack buffer when caching an oversized OCSP response with OCSP stapling enabled.\n\n\n\nThis issue affects Apache Traffic Server: from 9.0.0 through 9.2.16, from 10.0.0 through 10.1.5, from 10.2.0 through 10.2.1.\n\n\n\nUsers are recommended to upgrade to version 9.2.17 or 10.2.2, which fix the issue.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-150531",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-150531"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread/cdsdplz88jyroyxxtwsp0c5333tn5xh3",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-17T15:24:18.537Z",
  "updatedAt": "2026-12-21T22:19:23.553Z",
  "firstSeenAt": "2026-12-18T01:55:48.051Z",
  "week": "2026-W51"
}
---

# Apache Traffic Server can overflow a stack buffer when caching an oversized OCSP response with OCSP stapling enabled\.

- **ID**: CVE\-2026\-150531
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-17

## 原文

Apache Traffic Server can overflow a stack buffer when caching an oversized OCSP response with OCSP stapling enabled\.
  
This issue affects Apache Traffic Server\: from 9\.0\.0 through 9\.2\.16, from 10\.0\.0 through 10\.1\.5, from 10\.2\.0 through 10\.2\.1\.
  
Users are recommended to upgrade to version 9\.2\.17 or 10\.2\.2, which fix the issue\.

## リンク

- [NVD CVE\-2026\-150531](<https://nvd.nist.gov/vuln/detail/CVE-2026-150531>)
- [lists\.apache\.org](<https://lists.apache.org/thread/cdsdplz88jyroyxxtwsp0c5333tn5xh3>)
