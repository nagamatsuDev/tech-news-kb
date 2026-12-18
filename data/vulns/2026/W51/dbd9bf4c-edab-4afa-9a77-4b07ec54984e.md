---
{
  "uuid": "dbd9bf4c-edab-4afa-9a77-4b07ec54984e",
  "ids": [
    "CVE-2026-150534"
  ],
  "title": "Apache Traffic Server's experimental stek_share plugin can overflow memory when an authenticated Raft peer sends a log entry or snapshot ...",
  "summary": "Apache Traffic Server's experimental stek_share plugin can overflow memory when an authenticated Raft peer sends a log entry or snapshot with an oversized length prefix.\n\n\n\nThis issue affects Apache Traffic Server: from 9.2.0 through 9.2.16, from 10.0.0 through 10.1.5, from 10.2.0 through 10.2.1.\n\n\n\nUsers are recommended to upgrade to version 9.2.17 or 10.2.2, which fix the issue.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-150534",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-150534"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread/cdsdplz88jyroyxxtwsp0c5333tn5xh3",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-17T15:24:21.857Z",
  "updatedAt": "2026-12-17T17:12:20.267Z",
  "firstSeenAt": "2026-12-18T01:55:48.051Z",
  "week": "2026-W51"
}
---

# Apache Traffic Server's experimental stek\_share plugin can overflow memory when an authenticated Raft peer sends a log entry or snapshot \.\.\.

- **ID**: CVE\-2026\-150534
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-17

## 原文

Apache Traffic Server's experimental stek\_share plugin can overflow memory when an authenticated Raft peer sends a log entry or snapshot with an oversized length prefix\.
  
This issue affects Apache Traffic Server\: from 9\.2\.0 through 9\.2\.16, from 10\.0\.0 through 10\.1\.5, from 10\.2\.0 through 10\.2\.1\.
  
Users are recommended to upgrade to version 9\.2\.17 or 10\.2\.2, which fix the issue\.

## リンク

- [NVD CVE\-2026\-150534](<https://nvd.nist.gov/vuln/detail/CVE-2026-150534>)
- [lists\.apache\.org](<https://lists.apache.org/thread/cdsdplz88jyroyxxtwsp0c5333tn5xh3>)
