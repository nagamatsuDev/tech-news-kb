---
{
  "uuid": "6da48bba-33af-4fbf-8ea0-c35fa3a0a47a",
  "ids": [
    "CVE-2026-137900"
  ],
  "title": "Improper isolation or compartmentalization vulnerability in Apache Syncope.",
  "summary": "Improper isolation or compartmentalization vulnerability in Apache Syncope.\n\n\n\nThe Groovy sandbox used for user-provided Implementations in Apache Syncope did not sufficiently restrict execution primitives. An authenticated user or delegated administrator with adequate privileges could bypass sandbox restrictions — including via reflection helpers, thread creation, Groovy process execution helpers and methods invoked on objects returned from sandboxed code — and execute arbitrary operating-system commands with the privileges of the Syncope server.\n\n\n\nThis issue affects Apache Syncope: from 4.0.0-M0 through 4.0.9, from 4.1.0-M0 through 4.1.4.\n\n\n\nUsers are recommended to upgrade to version 4.1.5 / 4.2.0, which fix the issue.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.2,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137900",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-137900"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread.html/m0xvhn8km2dsxqxvyrzroqmml3vzqz3z",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-21T15:35:54.697Z",
  "updatedAt": "2026-12-21T15:35:54.850Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# Improper isolation or compartmentalization vulnerability in Apache Syncope\.

- **ID**: CVE\-2026\-137900
- **危険度**: High（重要） (CVSS 7.2)
- **公開**: 2026-12-21

## 原文

Improper isolation or compartmentalization vulnerability in Apache Syncope\.
  
The Groovy sandbox used for user\-provided Implementations in Apache Syncope did not sufficiently restrict execution primitives\. An authenticated user or delegated administrator with adequate privileges could bypass sandbox restrictions — including via reflection helpers, thread creation, Groovy process execution helpers and methods invoked on objects returned from sandboxed code — and execute arbitrary operating\-system commands with the privileges of the Syncope server\.
  
This issue affects Apache Syncope\: from 4\.0\.0\-M0 through 4\.0\.9, from 4\.1\.0\-M0 through 4\.1\.4\.
  
Users are recommended to upgrade to version 4\.1\.5 / 4\.2\.0, which fix the issue\.

## リンク

- [NVD CVE\-2026\-137900](<https://nvd.nist.gov/vuln/detail/CVE-2026-137900>)
- [lists\.apache\.org](<https://lists.apache.org/thread.html/m0xvhn8km2dsxqxvyrzroqmml3vzqz3z>)
