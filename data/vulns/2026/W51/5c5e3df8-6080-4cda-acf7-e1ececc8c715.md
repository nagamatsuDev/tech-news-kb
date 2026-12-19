---
{
  "uuid": "5c5e3df8-6080-4cda-acf7-e1ececc8c715",
  "ids": [
    "CVE-2026-144287"
  ],
  "title": "Use after free in the TCP listen handler in Amazon FreeRTOS-Plus-TCP from V4.2.0 before V4.4.3 might allow remote unauthenticated actor t...",
  "summary": "Use after free in the TCP listen handler in Amazon FreeRTOS-Plus-TCP from V4.2.0 before V4.4.3 might allow remote unauthenticated actor to crash the device or corrupt heap memory via a TCP connection request received while the device's heap is exhausted.\n\n\n\nTo remediate this issue, users should upgrade to V4.4.3 and apply the fix to any forked or derivative code.",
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
      "kind": "vendor",
      "url": "https://github.com/FreeRTOS/FreeRTOS-Plus-TCP/security/advisories/GHSA-xqw2-gmf2-cjr5",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144287",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-144287"
    },
    {
      "kind": "reference",
      "url": "https://aws.amazon.com/security/security-bulletins/2026-236-aws/",
      "host": "aws.amazon.com",
      "label": "aws.amazon.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/FreeRTOS/FreeRTOS-Plus-TCP/releases/tag/V4.4.3",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-18T21:18:08.550Z",
  "updatedAt": "2026-12-18T21:18:08.550Z",
  "firstSeenAt": "2026-12-19T01:52:55.936Z",
  "week": "2026-W51"
}
---

# Use after free in the TCP listen handler in Amazon FreeRTOS\-Plus\-TCP from V4\.2\.0 before V4\.4\.3 might allow remote unauthenticated actor t\.\.\.

- **ID**: CVE\-2026\-144287
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-18

## 原文

Use after free in the TCP listen handler in Amazon FreeRTOS\-Plus\-TCP from V4\.2\.0 before V4\.4\.3 might allow remote unauthenticated actor to crash the device or corrupt heap memory via a TCP connection request received while the device's heap is exhausted\.
  
To remediate this issue, users should upgrade to V4\.4\.3 and apply the fix to any forked or derivative code\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/FreeRTOS/FreeRTOS-Plus-TCP/security/advisories/GHSA-xqw2-gmf2-cjr5>)
- [NVD CVE\-2026\-144287](<https://nvd.nist.gov/vuln/detail/CVE-2026-144287>)
- [aws\.amazon\.com](<https://aws.amazon.com/security/security-bulletins/2026-236-aws/>)
- [github\.com](<https://github.com/FreeRTOS/FreeRTOS-Plus-TCP/releases/tag/V4.4.3>)
