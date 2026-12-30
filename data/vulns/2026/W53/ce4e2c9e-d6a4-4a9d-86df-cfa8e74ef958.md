---
{
  "uuid": "ce4e2c9e-d6a4-4a9d-86df-cfa8e74ef958",
  "ids": [
    "CVE-2026-149118"
  ],
  "title": "Apache ActiveMQ does not sufficiently restrict transport-factory selection during WebSocket subprotocol negotiation.",
  "summary": "Apache ActiveMQ does not sufficiently restrict transport-factory selection during WebSocket subprotocol negotiation. A remote, unauthenticated attacker with access to an enabled WebSocket (WS or WSS) connector can submit a crafted HTTP upgrade request that causes the broker to invoke unintended transport factories and load attacker-controlled broker configuration. This may lead to arbitrary code execution with the privileges of the broker process. The vulnerable processing occurs before broker authentication and authorization, so those controls do not prevent exploitation. A WS or WSS connector must be enabled and reachable to be exploitable; WebSocket transport is disabled by default in the standard broker configuration.\n\n\n\nThis issue affects Apache ActiveMQ HTTP: from 5.14.0 before 5.19.13, from 6.0.0 before 6.4.1; Apache ActiveMQ Broker: from 5.14.0 before 5.19.13, from 6.0.0 before 6.4.1; Apache ActiveMQ All: from 5.14.0 before 5.19.13, from 6.0.0 before 6.4.1; Apache ActiveMQ: from 5.14.0 before 5.19.13, from 6.0.0 before 6.4.1.\n\n\n\n\nUsers are recommended to upgrade to version 5.19.13 or 6.4.1, which fixes the issue.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149118",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149118"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread.html/6lfpmrkq32xy9k93md6k12jyjo7fnltq",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-27T20:19:38.097Z",
  "updatedAt": "2026-12-29T14:19:51.137Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# Apache ActiveMQ does not sufficiently restrict transport\-factory selection during WebSocket subprotocol negotiation\.

- **ID**: CVE\-2026\-149118
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-27

## 原文

Apache ActiveMQ does not sufficiently restrict transport\-factory selection during WebSocket subprotocol negotiation\. A remote, unauthenticated attacker with access to an enabled WebSocket \(WS or WSS\) connector can submit a crafted HTTP upgrade request that causes the broker to invoke unintended transport factories and load attacker\-controlled broker configuration\. This may lead to arbitrary code execution with the privileges of the broker process\. The vulnerable processing occurs before broker authentication and authorization, so those controls do not prevent exploitation\. A WS or WSS connector must be enabled and reachable to be exploitable; WebSocket transport is disabled by default in the standard broker configuration\.
  
This issue affects Apache ActiveMQ HTTP\: from 5\.14\.0 before 5\.19\.13, from 6\.0\.0 before 6\.4\.1; Apache ActiveMQ Broker\: from 5\.14\.0 before 5\.19\.13, from 6\.0\.0 before 6\.4\.1; Apache ActiveMQ All\: from 5\.14\.0 before 5\.19\.13, from 6\.0\.0 before 6\.4\.1; Apache ActiveMQ\: from 5\.14\.0 before 5\.19\.13, from 6\.0\.0 before 6\.4\.1\.
  
Users are recommended to upgrade to version 5\.19\.13 or 6\.4\.1, which fixes the issue\.

## リンク

- [NVD CVE\-2026\-149118](<https://nvd.nist.gov/vuln/detail/CVE-2026-149118>)
- [lists\.apache\.org](<https://lists.apache.org/thread.html/6lfpmrkq32xy9k93md6k12jyjo7fnltq>)
