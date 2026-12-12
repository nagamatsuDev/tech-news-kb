---
{
  "uuid": "b32fa9da-fabc-44be-aba9-ce9b42db52dd",
  "ids": [
    "CVE-2026-113701"
  ],
  "title": "A path traversal vulnerability in the administrative payload upload could allow an attacker with administrator credentials to write or de...",
  "summary": "A path traversal vulnerability in the administrative payload upload could allow an attacker with administrator credentials to write or delete files outside the intended directory. The upload paths were resolved before the command was authorized.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.6,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-113701",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-113701"
    },
    {
      "kind": "reference",
      "url": "https://docs.azul.com/payara-community/release-notes/release-notes-7.2026.12.html",
      "host": "docs.azul.com",
      "label": "docs.azul.com"
    },
    {
      "kind": "reference",
      "url": "https://docs.azul.com/payara-community/security/security-fix-list.html",
      "host": "docs.azul.com",
      "label": "docs.azul.com"
    },
    {
      "kind": "reference",
      "url": "https://docs.azul.com/payara/release-notes/release-notes-7.7.0.html",
      "host": "docs.azul.com",
      "label": "docs.azul.com"
    },
    {
      "kind": "reference",
      "url": "https://docs.azul.com/payara/version/4/release-notes/release-notes-4.1.2.191.62.html",
      "host": "docs.azul.com",
      "label": "docs.azul.com"
    },
    {
      "kind": "reference",
      "url": "https://docs.azul.com/payara/version/5/release-notes/release-notes-5.94.0.html",
      "host": "docs.azul.com",
      "label": "docs.azul.com"
    }
  ],
  "publishedAt": "2026-12-11T12:19:55.793Z",
  "updatedAt": "2026-12-11T12:19:55.793Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# A path traversal vulnerability in the administrative payload upload could allow an attacker with administrator credentials to write or de\.\.\.

- **ID**: CVE\-2026\-113701
- **危険度**: High（重要） (CVSS 8.6)
- **公開**: 2026-12-11

## 原文

A path traversal vulnerability in the administrative payload upload could allow an attacker with administrator credentials to write or delete files outside the intended directory\. The upload paths were resolved before the command was authorized\.

## リンク

- [NVD CVE\-2026\-113701](<https://nvd.nist.gov/vuln/detail/CVE-2026-113701>)
- [docs\.azul\.com](<https://docs.azul.com/payara-community/release-notes/release-notes-7.2026.12.html>)
- [docs\.azul\.com](<https://docs.azul.com/payara-community/security/security-fix-list.html>)
- [docs\.azul\.com](<https://docs.azul.com/payara/release-notes/release-notes-7.7.0.html>)
- [docs\.azul\.com](<https://docs.azul.com/payara/version/4/release-notes/release-notes-4.1.2.191.62.html>)
- [docs\.azul\.com](<https://docs.azul.com/payara/version/5/release-notes/release-notes-5.94.0.html>)
