---
{
  "uuid": "e0d704bd-ca9e-4dfb-b30f-516ebca3a64d",
  "ids": [
    "CVE-2026-150102"
  ],
  "title": "yii2-grid uses a weak algorithm with a default salt to generate the token hash.",
  "summary": "yii2-grid uses a weak algorithm with a default salt to generate the token hash. This allows an attacker who obtains token hash to decode the token value. \n\n\nMaintainers of this project were notified early about this vulnerability, but did not respond with the details of the vulnerability or vulnerable version range. Only version 3.5.3 was tested and confirmed as vulnerable, other versions were not tested but might also be vulnerable.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.2,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-150102",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-150102"
    },
    {
      "kind": "reference",
      "url": "https://cert.pl/posts/2026/12/CVE-2026-150101",
      "host": "cert.pl",
      "label": "cert.pl"
    }
  ],
  "publishedAt": "2026-12-22T11:18:35.743Z",
  "updatedAt": "2026-12-22T19:18:28.970Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# yii2\-grid uses a weak algorithm with a default salt to generate the token hash\.

- **ID**: CVE\-2026\-150102
- **危険度**: High（重要） (CVSS 8.2)
- **公開**: 2026-12-22

## 原文

yii2\-grid uses a weak algorithm with a default salt to generate the token hash\. This allows an attacker who obtains token hash to decode the token value\. 
  
Maintainers of this project were notified early about this vulnerability, but did not respond with the details of the vulnerability or vulnerable version range\. Only version 3\.5\.3 was tested and confirmed as vulnerable, other versions were not tested but might also be vulnerable\.

## リンク

- [NVD CVE\-2026\-150102](<https://nvd.nist.gov/vuln/detail/CVE-2026-150102>)
- [cert\.pl](<https://cert.pl/posts/2026/12/CVE-2026-150101>)
