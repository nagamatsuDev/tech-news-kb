---
{
  "uuid": "5d3c389f-de20-4b2b-9e71-9f3dbb5ddcbc",
  "ids": [
    "CVE-2026-149841"
  ],
  "title": "Postiz accepted a mobile sign-in credential on web pages outside the handoff it was meant for.",
  "summary": "Postiz accepted a mobile sign-in credential on web pages outside the handoff it was meant for. Some authenticated requests also preferred a request-supplied credential over the browser’s session cookie. The audit found that these identity-handling weaknesses, combined with other web control gaps, could compromise an account after a user interaction.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149841",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149841"
    },
    {
      "kind": "patch",
      "url": "https://github.com/gitroomhq/postiz-app/commit/6e0a37db918cc3210c742e5f7f0d3d749307fe24",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://gadvisory.org/advisories/PSA-2026-4FTFKW",
      "host": "gadvisory.org",
      "label": "gadvisory.org"
    },
    {
      "kind": "reference",
      "url": "https://github.com/gitroomhq/postiz-app",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-10T20:21:26.637Z",
  "updatedAt": "2026-12-11T19:18:10.767Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# Postiz accepted a mobile sign\-in credential on web pages outside the handoff it was meant for\.

- **ID**: CVE\-2026\-149841
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-10

## 原文

Postiz accepted a mobile sign\-in credential on web pages outside the handoff it was meant for\. Some authenticated requests also preferred a request\-supplied credential over the browser’s session cookie\. The audit found that these identity\-handling weaknesses, combined with other web control gaps, could compromise an account after a user interaction\.

## リンク

- [NVD CVE\-2026\-149841](<https://nvd.nist.gov/vuln/detail/CVE-2026-149841>)
- [修正 \(github\.com\)](<https://github.com/gitroomhq/postiz-app/commit/6e0a37db918cc3210c742e5f7f0d3d749307fe24>)
- [gadvisory\.org](<https://gadvisory.org/advisories/PSA-2026-4FTFKW>)
- [github\.com](<https://github.com/gitroomhq/postiz-app>)
