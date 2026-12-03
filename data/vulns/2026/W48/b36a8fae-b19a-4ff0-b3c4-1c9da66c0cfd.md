---
{
  "uuid": "b36a8fae-b19a-4ff0-b3c4-1c9da66c0cfd",
  "ids": [
    "CVE-2026-86470"
  ],
  "title": "Allocation of resources without limits or throttling vulnerability in Apache SkyWalking BanyanDB.",
  "summary": "Allocation of resources without limits or throttling vulnerability in Apache SkyWalking BanyanDB.\n\n\n\nUncontrolled resource consumption in Apache SkyWalking BanyanDB's query API allows a remote unauthenticated attacker to cause the server to exhaust memory and terminate. A query request can specify an arbitrarily large result limit and offset, which the server uses to pre-allocate result buffers without an upper bound; a single request may force an allocation of tens of gigabytes and cause the process to be killed\n\n\n\nThis issue affects Apache SkyWalking BanyanDB: from 0.11.0 before 0.11.1.\n\n\n\nUsers are recommended to upgrade to version 0.11.1, which fixes the issue.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-86470",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-86470"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread/q49v0tcrx0rpnvxxbk6w7c69yd87sh39",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-11-26T13:16:46.093Z",
  "updatedAt": "2026-12-02T19:05:06.253Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W48"
}
---

# Allocation of resources without limits or throttling vulnerability in Apache SkyWalking BanyanDB\.

- **ID**: CVE\-2026\-86470
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-11-26

## 原文

Allocation of resources without limits or throttling vulnerability in Apache SkyWalking BanyanDB\.
  
Uncontrolled resource consumption in Apache SkyWalking BanyanDB's query API allows a remote unauthenticated attacker to cause the server to exhaust memory and terminate\. A query request can specify an arbitrarily large result limit and offset, which the server uses to pre\-allocate result buffers without an upper bound; a single request may force an allocation of tens of gigabytes and cause the process to be killed
  
This issue affects Apache SkyWalking BanyanDB\: from 0\.11\.0 before 0\.11\.1\.
  
Users are recommended to upgrade to version 0\.11\.1, which fixes the issue\.

## リンク

- [NVD CVE\-2026\-86470](<https://nvd.nist.gov/vuln/detail/CVE-2026-86470>)
- [lists\.apache\.org](<https://lists.apache.org/thread/q49v0tcrx0rpnvxxbk6w7c69yd87sh39>)
