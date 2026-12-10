---
{
  "uuid": "d96e4da4-aeae-40fb-8ad0-d21ae142d86d",
  "ids": [
    "CVE-2026-84407"
  ],
  "title": "An argument injection vulnerability was discovered in a network interface configuration script due to unquoted processing of its input ar...",
  "summary": "An argument injection vulnerability was discovered in a network interface configuration script due to unquoted processing of its input argument. A local attacker with access to a service account that can invoke the script with elevated privileges can craft an argument that is interpreted as an additional file path, causing the ownership and permissions of arbitrary files to be changed to values controlled by the attacker. This can be leveraged to escalate privileges to root and fully compromise the appliance.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.8,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-84407",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-84407"
    },
    {
      "kind": "reference",
      "url": "https://security.nozominetworks.com/NN-2026:35-01/",
      "host": "security.nozominetworks.com",
      "label": "security.nozominetworks.com"
    }
  ],
  "publishedAt": "2026-12-09T20:30:47.310Z",
  "updatedAt": "2026-12-09T20:30:47.480Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# An argument injection vulnerability was discovered in a network interface configuration script due to unquoted processing of its input ar\.\.\.

- **ID**: CVE\-2026\-84407
- **危険度**: High（重要） (CVSS 7.8)
- **公開**: 2026-12-09

## 原文

An argument injection vulnerability was discovered in a network interface configuration script due to unquoted processing of its input argument\. A local attacker with access to a service account that can invoke the script with elevated privileges can craft an argument that is interpreted as an additional file path, causing the ownership and permissions of arbitrary files to be changed to values controlled by the attacker\. This can be leveraged to escalate privileges to root and fully compromise the appliance\.

## リンク

- [NVD CVE\-2026\-84407](<https://nvd.nist.gov/vuln/detail/CVE-2026-84407>)
- [security\.nozominetworks\.com](<https://security.nozominetworks.com/NN-2026:35-01/>)
