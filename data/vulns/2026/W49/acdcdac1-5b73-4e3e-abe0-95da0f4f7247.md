---
{
  "uuid": "acdcdac1-5b73-4e3e-abe0-95da0f4f7247",
  "ids": [
    "CVE-2026-80279"
  ],
  "title": "Due to missing authorization on Elecq’s cloud platform, the PIN code of a charging station could be retrieved based on its serial number.",
  "summary": "Due to missing authorization on Elecq’s cloud platform, the PIN code of a charging station could be retrieved based on its serial number. The issues were identified through coordinated testing by ElaadNL. There is no indication of exploitation in the wild prior to remediation. The affected Elecq Cloud Platform API has since been fixed in production for all users. The platform is operated by Elecq as a managed service and does not expose a public version number to customers.",
  "translation": "none",
  "severity": "critical",
  "cvssScore": 9.3,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:H/SI:H/SA:L/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-80279",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-80279"
    },
    {
      "kind": "reference",
      "url": "https://csirt.divd.nl/CVE-2026-80279/",
      "host": "csirt.divd.nl",
      "label": "csirt.divd.nl"
    }
  ],
  "publishedAt": "2026-11-30T08:17:59.067Z",
  "updatedAt": "2026-11-30T08:17:59.067Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# Due to missing authorization on Elecq’s cloud platform, the PIN code of a charging station could be retrieved based on its serial number\.

- **ID**: CVE\-2026\-80279
- **危険度**: Critical（緊急） (CVSS 9.3)
- **公開**: 2026-11-30

## 原文

Due to missing authorization on Elecq’s cloud platform, the PIN code of a charging station could be retrieved based on its serial number\. The issues were identified through coordinated testing by ElaadNL\. There is no indication of exploitation in the wild prior to remediation\. The affected Elecq Cloud Platform API has since been fixed in production for all users\. The platform is operated by Elecq as a managed service and does not expose a public version number to customers\.

## リンク

- [NVD CVE\-2026\-80279](<https://nvd.nist.gov/vuln/detail/CVE-2026-80279>)
- [csirt\.divd\.nl](<https://csirt.divd.nl/CVE-2026-80279/>)
