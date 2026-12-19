---
{
  "uuid": "a5e3ccc1-f84e-4bf6-add8-2a1ca3fb3460",
  "ids": [
    "CVE-2026-150537"
  ],
  "title": "Apache Traffic Server accepts an origin certificate whose DNS subjectAltName does not match the origin name if its Common Name matches.",
  "summary": "Apache Traffic Server accepts an origin certificate whose DNS subjectAltName does not match the origin name if its Common Name matches.\n\n\n\nThis issue affects Apache Traffic Server: from 9.0.0 through 9.2.16, from 10.0.0 through 10.1.5, from 10.2.0 through 10.2.1.\n\n\n\nUsers are recommended to upgrade to version 9.2.17 or 10.2.2, which fix the issue.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.4,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-150537",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-150537"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread/cdsdplz88jyroyxxtwsp0c5333tn5xh3",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-17T15:24:23.510Z",
  "updatedAt": "2026-12-18T17:18:03.463Z",
  "firstSeenAt": "2026-12-18T01:55:48.051Z",
  "week": "2026-W51"
}
---

# Apache Traffic Server accepts an origin certificate whose DNS subjectAltName does not match the origin name if its Common Name matches\.

- **ID**: CVE\-2026\-150537
- **危険度**: High（重要） (CVSS 7.4)
- **公開**: 2026-12-17

## 原文

Apache Traffic Server accepts an origin certificate whose DNS subjectAltName does not match the origin name if its Common Name matches\.
  
This issue affects Apache Traffic Server\: from 9\.0\.0 through 9\.2\.16, from 10\.0\.0 through 10\.1\.5, from 10\.2\.0 through 10\.2\.1\.
  
Users are recommended to upgrade to version 9\.2\.17 or 10\.2\.2, which fix the issue\.

## リンク

- [NVD CVE\-2026\-150537](<https://nvd.nist.gov/vuln/detail/CVE-2026-150537>)
- [lists\.apache\.org](<https://lists.apache.org/thread/cdsdplz88jyroyxxtwsp0c5333tn5xh3>)
