---
{
  "uuid": "ebc46ac3-4c30-4cc7-ba8b-ffac2ae43c8a",
  "ids": [
    "CVE-2026-127165"
  ],
  "title": "In LXD, an argument injection vulnerability allows an authenticated attacker with backup or image creation permission to execute commands...",
  "summary": "In LXD, an argument injection vulnerability allows an authenticated attacker with backup or image creation permission to execute commands as root on the host on deployments where AppArmor confinement is unavailable, and to cause denial of service on any deployment.\n\n The compression algorithm validation added to restrict which compression tools can be invoked checks only the command's name and passes all remaining user-supplied arguments to the compression tool, so options such as an output file or resource-exhaustion flags can be injected. This allows an attacker to write an attacker-controlled file to an arbitrary host path, leading to command execution as root on systems without AppArmor confinement, and to exhaust host memory and CPU, denying service to all instances on the host.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.7,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://github.com/canonical/lxd/security/advisories/GHSA-r2g4-9gv4-w6cx",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-127165",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-127165"
    },
    {
      "kind": "reference",
      "url": "https://discourse.ubuntu.com/t/security-advisory-fixes-available-for-multiple-vulnerabilities-affecting-lxd/93377",
      "host": "discourse.ubuntu.com",
      "label": "discourse.ubuntu.com"
    }
  ],
  "publishedAt": "2026-12-18T16:17:56.110Z",
  "updatedAt": "2026-12-18T19:17:48.357Z",
  "firstSeenAt": "2026-12-19T01:52:55.936Z",
  "week": "2026-W51"
}
---

# In LXD, an argument injection vulnerability allows an authenticated attacker with backup or image creation permission to execute commands\.\.\.

- **ID**: CVE\-2026\-127165
- **危険度**: High（重要） (CVSS 8.7)
- **公開**: 2026-12-18

## 原文

In LXD, an argument injection vulnerability allows an authenticated attacker with backup or image creation permission to execute commands as root on the host on deployments where AppArmor confinement is unavailable, and to cause denial of service on any deployment\.
  
 The compression algorithm validation added to restrict which compression tools can be invoked checks only the command's name and passes all remaining user\-supplied arguments to the compression tool, so options such as an output file or resource\-exhaustion flags can be injected\. This allows an attacker to write an attacker\-controlled file to an arbitrary host path, leading to command execution as root on systems without AppArmor confinement, and to exhaust host memory and CPU, denying service to all instances on the host\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/canonical/lxd/security/advisories/GHSA-r2g4-9gv4-w6cx>)
- [NVD CVE\-2026\-127165](<https://nvd.nist.gov/vuln/detail/CVE-2026-127165>)
- [discourse\.ubuntu\.com](<https://discourse.ubuntu.com/t/security-advisory-fixes-available-for-multiple-vulnerabilities-affecting-lxd/93377>)
