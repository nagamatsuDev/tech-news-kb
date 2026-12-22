---
{
  "uuid": "30636418-feee-4c2c-aa4f-6eb49e6edfac",
  "ids": [
    "CVE-2026-116498"
  ],
  "title": "The Popup Builder  WordPress plugin before 4.4.8 does not properly sanitize and escape a popup shortcode attribute before storing it and ...",
  "summary": "The Popup Builder  WordPress plugin before 4.4.8 does not properly sanitize and escape a popup shortcode attribute before storing it and passing it to a client-side script evaluation, allowing unauthenticated users to inject arbitrary JavaScript that executes in the browser session of any visitor, including a logged-in administrator, who views an affected front-end page.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "JavaScript/TypeScript",
    "PHP"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-116498",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-116498"
    },
    {
      "kind": "reference",
      "url": "https://wpscan.com/vulnerability/56c83aaf-5bed-4122-b206-cbfa0cb95a68/",
      "host": "wpscan.com",
      "label": "wpscan.com"
    }
  ],
  "publishedAt": "2026-12-20T20:27:56.870Z",
  "updatedAt": "2026-12-21T14:23:20.603Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# The Popup Builder WordPress plugin before 4\.4\.8 does not properly sanitize and escape a popup shortcode attribute before storing it and \.\.\.

- **ID**: CVE\-2026\-116498
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: JavaScript/TypeScript, PHP
- **公開**: 2026-12-20

## 原文

The Popup Builder  WordPress plugin before 4\.4\.8 does not properly sanitize and escape a popup shortcode attribute before storing it and passing it to a client\-side script evaluation, allowing unauthenticated users to inject arbitrary JavaScript that executes in the browser session of any visitor, including a logged\-in administrator, who views an affected front\-end page\.

## リンク

- [NVD CVE\-2026\-116498](<https://nvd.nist.gov/vuln/detail/CVE-2026-116498>)
- [wpscan\.com](<https://wpscan.com/vulnerability/56c83aaf-5bed-4122-b206-cbfa0cb95a68/>)
