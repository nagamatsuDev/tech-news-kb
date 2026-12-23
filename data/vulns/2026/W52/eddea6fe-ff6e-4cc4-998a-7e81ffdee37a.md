---
{
  "uuid": "eddea6fe-ff6e-4cc4-998a-7e81ffdee37a",
  "ids": [
    "CVE-2026-114172"
  ],
  "title": "An OS\ncommand injection vulnerability in the VPN controller's thirdvpn get_ping\noperation of TP-Link Archer AX12 v1 allows an adjacent, a...",
  "summary": "An OS\ncommand injection vulnerability in the VPN controller's thirdvpn get_ping\noperation of TP-Link Archer AX12 v1 allows an adjacent, authenticated attacker\nwith administrative privileges to inject arbitrary system commands through\ncrafted input supplied to the id parameter. \n\n\n\n\n\nSuccessful\nexploitation could allow the attacker to execute arbitrary commands with root\nprivileges, potentially resulting in full control of the affected device and\ncompromise of its confidentiality, integrity, and availability.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.5,
  "cvssVector": "CVSS:4.0/AV:A/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:L/SI:L/SA:L/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-114172",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-114172"
    },
    {
      "kind": "reference",
      "url": "https://www.tp-link.com/en/support/download/archer-ax12/#Firmware",
      "host": "www.tp-link.com",
      "label": "www.tp-link.com"
    },
    {
      "kind": "reference",
      "url": "https://www.tp-link.com/us/support/faq/5442/",
      "host": "www.tp-link.com",
      "label": "www.tp-link.com"
    }
  ],
  "publishedAt": "2026-12-21T18:19:15.630Z",
  "updatedAt": "2026-12-22T05:20:03.330Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# An OS command injection vulnerability in the VPN controller's thirdvpn get\_ping operation of TP\-Link Archer AX12 v1 allows an adjacent, a\.\.\.

- **ID**: CVE\-2026\-114172
- **危険度**: High（重要） (CVSS 8.5)
- **公開**: 2026-12-21

## 原文

An OS  
command injection vulnerability in the VPN controller's thirdvpn get\_ping  
operation of TP\-Link Archer AX12 v1 allows an adjacent, authenticated attacker  
with administrative privileges to inject arbitrary system commands through  
crafted input supplied to the id parameter\. 
  
Successful  
exploitation could allow the attacker to execute arbitrary commands with root  
privileges, potentially resulting in full control of the affected device and  
compromise of its confidentiality, integrity, and availability\.

## リンク

- [NVD CVE\-2026\-114172](<https://nvd.nist.gov/vuln/detail/CVE-2026-114172>)
- [www\.tp\-link\.com](<https://www.tp-link.com/en/support/download/archer-ax12/#Firmware>)
- [www\.tp\-link\.com](<https://www.tp-link.com/us/support/faq/5442/>)
