---
{
  "uuid": "7f1bf64b-5aa5-4cdb-866f-adac362ed72c",
  "ids": [
    "CVE-2026-119815"
  ],
  "title": "An authenticated user with no management permissions can create and invoke a javax.management.loading.MLet MBean via a direct JMX connect...",
  "summary": "An authenticated user with no management permissions can create and invoke a javax.management.loading.MLet MBean via a direct JMX connection (not enabled by default) to load attacker-controlled classes into the broker JVM, bypassing management RBAC.\n\nThis issue affects Apache Artemis: from 2.50.0 through 2.57.0; Apache ActiveMQ Artemis: from 1.0.0 through 2.44.0.\n\nUsers are recommended to upgrade to version 2.58.0, which fixes the issue.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-119815",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-119815"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread.html/t7q4plfq5zdhrw1mfzt12vx5ytb10rlm",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-23T21:18:37.990Z",
  "updatedAt": "2026-12-29T19:21:39.077Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W52"
}
---

# An authenticated user with no management permissions can create and invoke a javax\.management\.loading\.MLet MBean via a direct JMX connect\.\.\.

- **ID**: CVE\-2026\-119815
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-23

## 原文

An authenticated user with no management permissions can create and invoke a javax\.management\.loading\.MLet MBean via a direct JMX connection \(not enabled by default\) to load attacker\-controlled classes into the broker JVM, bypassing management RBAC\.
  
This issue affects Apache Artemis\: from 2\.50\.0 through 2\.57\.0; Apache ActiveMQ Artemis\: from 1\.0\.0 through 2\.44\.0\.
  
Users are recommended to upgrade to version 2\.58\.0, which fixes the issue\.

## リンク

- [NVD CVE\-2026\-119815](<https://nvd.nist.gov/vuln/detail/CVE-2026-119815>)
- [lists\.apache\.org](<https://lists.apache.org/thread.html/t7q4plfq5zdhrw1mfzt12vx5ytb10rlm>)
