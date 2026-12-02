---
{
  "uuid": "e5aa9b54-acfa-4ab5-9c9b-0ad4cf76a285",
  "ids": [
    "CVE-2026-138726"
  ],
  "title": "An XML External Entity (XXE) vulnerability in WatchGuard Endpoint Security's shared XML processing component allows a local attacker to a...",
  "summary": "An XML External Entity (XXE) vulnerability in WatchGuard Endpoint Security's shared XML processing component allows a local attacker to achieve SYSTEM-level disclosure of local files, server-side request forgery, or denial of service by supplying a crafted XML document containing an external entity reference that is loaded by a privileged WatchGuard Endpoint Security service during configuration, plugin manifest, license, or update processing.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.2,
  "cvssVector": "CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:N/VA:N/SC:L/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-138726",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-138726"
    },
    {
      "kind": "reference",
      "url": "https://psirt.watchguard.com/CVE-2026-138726",
      "host": "psirt.watchguard.com",
      "label": "psirt.watchguard.com"
    }
  ],
  "publishedAt": "2026-12-02T17:17:28.723Z",
  "updatedAt": "2026-12-02T17:17:28.723Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# An XML External Entity \(XXE\) vulnerability in WatchGuard Endpoint Security's shared XML processing component allows a local attacker to a\.\.\.

- **ID**: CVE\-2026\-138726
- **危険度**: High（重要） (CVSS 8.2)
- **公開**: 2026-12-02

## 原文

An XML External Entity \(XXE\) vulnerability in WatchGuard Endpoint Security's shared XML processing component allows a local attacker to achieve SYSTEM\-level disclosure of local files, server\-side request forgery, or denial of service by supplying a crafted XML document containing an external entity reference that is loaded by a privileged WatchGuard Endpoint Security service during configuration, plugin manifest, license, or update processing\.

## リンク

- [NVD CVE\-2026\-138726](<https://nvd.nist.gov/vuln/detail/CVE-2026-138726>)
- [psirt\.watchguard\.com](<https://psirt.watchguard.com/CVE-2026-138726>)
