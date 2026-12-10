---
{
  "uuid": "eb2478dd-759f-45cf-ad30-aee6afab9e55",
  "ids": [
    "CVE-2026-81857"
  ],
  "title": "A denial of service vulnerability was discovered in the S7 protocol parsing functionality due to insufficient validation of the item coun...",
  "summary": "A denial of service vulnerability was discovered in the S7 protocol parsing functionality due to insufficient validation of the item counts declared in a request. An unauthenticated attacker who can inject traffic on a monitored network segment can send a single crafted S7 request that makes the traffic analysis engine allocate an excessive amount of memory, which is retained until the engine is restarted. Repeated requests can exhaust the appliance memory and disrupt traffic analysis.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-81857",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-81857"
    },
    {
      "kind": "reference",
      "url": "https://security.nozominetworks.com/NN-2026:30-01/",
      "host": "security.nozominetworks.com",
      "label": "security.nozominetworks.com"
    }
  ],
  "publishedAt": "2026-12-09T20:29:31.487Z",
  "updatedAt": "2026-12-09T20:29:31.650Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# A denial of service vulnerability was discovered in the S7 protocol parsing functionality due to insufficient validation of the item coun\.\.\.

- **ID**: CVE\-2026\-81857
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-09

## 原文

A denial of service vulnerability was discovered in the S7 protocol parsing functionality due to insufficient validation of the item counts declared in a request\. An unauthenticated attacker who can inject traffic on a monitored network segment can send a single crafted S7 request that makes the traffic analysis engine allocate an excessive amount of memory, which is retained until the engine is restarted\. Repeated requests can exhaust the appliance memory and disrupt traffic analysis\.

## リンク

- [NVD CVE\-2026\-81857](<https://nvd.nist.gov/vuln/detail/CVE-2026-81857>)
- [security\.nozominetworks\.com](<https://security.nozominetworks.com/NN-2026:30-01/>)
