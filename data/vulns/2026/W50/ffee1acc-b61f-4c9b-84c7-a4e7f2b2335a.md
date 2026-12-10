---
{
  "uuid": "ffee1acc-b61f-4c9b-84c7-a4e7f2b2335a",
  "ids": [
    "CVE-2026-148706"
  ],
  "title": "N-able N-central before 2026.4.1 HF5 loads a Java class named by the stored value type of a profile setting, and request parameter bindin...",
  "summary": "N-able N-central before 2026.4.1 HF5 loads a Java class named by the stored value type of a profile setting, and request parameter binding allows a user to change that value type. An authenticated attacker with low privileges can cause the server to load a class of their choosing and execute arbitrary code as the N-central service account.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.7,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [],
  "languages": [
    "Java/Kotlin"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-148706",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-148706"
    },
    {
      "kind": "reference",
      "url": "https://me.n-able.com/s/security-advisory/aArVy0000002tYHKAY",
      "host": "me.n-able.com",
      "label": "me.n-able.com"
    }
  ],
  "publishedAt": "2026-12-09T15:18:59.523Z",
  "updatedAt": "2026-12-10T05:20:08.873Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# N\-able N\-central before 2026\.4\.1 HF5 loads a Java class named by the stored value type of a profile setting, and request parameter bindin\.\.\.

- **ID**: CVE\-2026\-148706
- **危険度**: High（重要） (CVSS 8.7)
- **言語**: Java/Kotlin
- **公開**: 2026-12-09

## 原文

N\-able N\-central before 2026\.4\.1 HF5 loads a Java class named by the stored value type of a profile setting, and request parameter binding allows a user to change that value type\. An authenticated attacker with low privileges can cause the server to load a class of their choosing and execute arbitrary code as the N\-central service account\.

## リンク

- [NVD CVE\-2026\-148706](<https://nvd.nist.gov/vuln/detail/CVE-2026-148706>)
- [me\.n\-able\.com](<https://me.n-able.com/s/security-advisory/aArVy0000002tYHKAY>)
