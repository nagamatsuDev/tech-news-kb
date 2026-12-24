---
{
  "uuid": "13af8740-a8dd-413f-bd5a-6fbaa42bb7dc",
  "ids": [
    "CVE-2026-50535"
  ],
  "title": "The Order GLPI plugin allows users to manage order management within GLPI.",
  "summary": "The Order GLPI plugin allows users to manage order management within GLPI. In version 2.12.7 and prior, the GLPI Orders Management plugin renders the stored Delivery Form field without HTML escaping. A privileged user who can edit the field can store JavaScript that runs in the browser of a user viewing the affected delivery information. Version 2.12.8 fixes the issue.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.3,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:P/PR:H/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/pluginsGLPI/order/security/advisories/GHSA-3w5w-pp6p-wwjh",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-50535",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-50535"
    },
    {
      "kind": "patch",
      "url": "https://github.com/pluginsGLPI/order/commit/842f1c62f08d279dd8923e531dea60cdc37359f7",
      "host": "github.com",
      "label": "修正 (github.com)"
    }
  ],
  "publishedAt": "2026-12-23T20:19:42.280Z",
  "updatedAt": "2026-12-23T20:19:42.280Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# The Order GLPI plugin allows users to manage order management within GLPI\.

- **ID**: CVE\-2026\-50535
- **危険度**: High（重要） (CVSS 7.3)
- **言語**: JavaScript/TypeScript
- **公開**: 2026-12-23

## 原文

The Order GLPI plugin allows users to manage order management within GLPI\. In version 2\.12\.7 and prior, the GLPI Orders Management plugin renders the stored Delivery Form field without HTML escaping\. A privileged user who can edit the field can store JavaScript that runs in the browser of a user viewing the affected delivery information\. Version 2\.12\.8 fixes the issue\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/pluginsGLPI/order/security/advisories/GHSA-3w5w-pp6p-wwjh>)
- [NVD CVE\-2026\-50535](<https://nvd.nist.gov/vuln/detail/CVE-2026-50535>)
- [修正 \(github\.com\)](<https://github.com/pluginsGLPI/order/commit/842f1c62f08d279dd8923e531dea60cdc37359f7>)
