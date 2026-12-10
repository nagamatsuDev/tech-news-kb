---
{
  "uuid": "b6cefdc8-83df-41c2-b98d-32f8ffbb27b3",
  "ids": [
    "CVE-2026-144223"
  ],
  "title": "An unauthenticated local process, when accessing the embedded WebView debugging interface in the Autodesk Fusion desktop application, can...",
  "summary": "An unauthenticated local process, when accessing the embedded WebView debugging interface in the Autodesk Fusion desktop application, can trigger an Improper Access Control vulnerability. A malicious actor may leverage this vulnerability to execute arbitrary JavaScript within the WebView, read local files, or obtain authentication tokens associated with the current user.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.6,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:C/C:H/I:H/A:H",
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
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144223",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-144223"
    },
    {
      "kind": "reference",
      "url": "https://dl.appstreaming.autodesk.com/production/installers/Fusion%20Client%20Downloader.dmg",
      "host": "dl.appstreaming.autodesk.com",
      "label": "dl.appstreaming.autodesk.com"
    },
    {
      "kind": "reference",
      "url": "https://www.autodesk.com/trust/security-advisories/adsk-sa-2026-0027",
      "host": "www.autodesk.com",
      "label": "www.autodesk.com"
    }
  ],
  "publishedAt": "2026-12-08T15:17:48.467Z",
  "updatedAt": "2026-12-09T20:23:57.320Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W50"
}
---

# An unauthenticated local process, when accessing the embedded WebView debugging interface in the Autodesk Fusion desktop application, can\.\.\.

- **ID**: CVE\-2026\-144223
- **危険度**: High（重要） (CVSS 8.6)
- **言語**: JavaScript/TypeScript
- **公開**: 2026-12-08

## 原文

An unauthenticated local process, when accessing the embedded WebView debugging interface in the Autodesk Fusion desktop application, can trigger an Improper Access Control vulnerability\. A malicious actor may leverage this vulnerability to execute arbitrary JavaScript within the WebView, read local files, or obtain authentication tokens associated with the current user\.

## リンク

- [NVD CVE\-2026\-144223](<https://nvd.nist.gov/vuln/detail/CVE-2026-144223>)
- [dl\.appstreaming\.autodesk\.com](<https://dl.appstreaming.autodesk.com/production/installers/Fusion%20Client%20Downloader.dmg>)
- [www\.autodesk\.com](<https://www.autodesk.com/trust/security-advisories/adsk-sa-2026-0027>)
