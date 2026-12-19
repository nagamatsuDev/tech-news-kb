---
{
  "uuid": "bf7cd5a0-4a58-4525-abea-4d11b87affba",
  "ids": [
    "CVE-2026-153039"
  ],
  "title": "Authentication bypass by spoofing in bridge MAC filtering in LXD allows an instance on a shared bridge with `security.mac_filtering` enab...",
  "summary": "Authentication bypass by spoofing in bridge MAC filtering in LXD allows an instance on a shared bridge with `security.mac_filtering` enabled to intercept and disrupt a neighbor's inbound traffic via sending spoofed link-local LLDP or STP frames.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:A/AC:L/PR:H/UI:N/S:C/C:H/I:N/A:H",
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
      "url": "https://github.com/canonical/lxd/security/advisories/GHSA-gwfc-v34g-cgvr",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-153039",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-153039"
    },
    {
      "kind": "reference",
      "url": "https://discourse.ubuntu.com/t/security-advisory-fixes-available-for-multiple-vulnerabilities-affecting-lxd/93377",
      "host": "discourse.ubuntu.com",
      "label": "discourse.ubuntu.com"
    }
  ],
  "publishedAt": "2026-12-18T16:18:11.823Z",
  "updatedAt": "2026-12-18T19:17:59.657Z",
  "firstSeenAt": "2026-12-19T01:52:55.936Z",
  "week": "2026-W51"
}
---

# Authentication bypass by spoofing in bridge MAC filtering in LXD allows an instance on a shared bridge with \`security\.mac\_filtering\` enab\.\.\.

- **ID**: CVE\-2026\-153039
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-18

## 原文

Authentication bypass by spoofing in bridge MAC filtering in LXD allows an instance on a shared bridge with \`security\.mac\_filtering\` enabled to intercept and disrupt a neighbor's inbound traffic via sending spoofed link\-local LLDP or STP frames\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/canonical/lxd/security/advisories/GHSA-gwfc-v34g-cgvr>)
- [NVD CVE\-2026\-153039](<https://nvd.nist.gov/vuln/detail/CVE-2026-153039>)
- [discourse\.ubuntu\.com](<https://discourse.ubuntu.com/t/security-advisory-fixes-available-for-multiple-vulnerabilities-affecting-lxd/93377>)
