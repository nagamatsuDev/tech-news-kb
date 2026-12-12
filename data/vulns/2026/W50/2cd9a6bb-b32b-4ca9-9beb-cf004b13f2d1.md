---
{
  "uuid": "2cd9a6bb-b32b-4ca9-9beb-cf004b13f2d1",
  "ids": [
    "CVE-2026-97393"
  ],
  "title": "Horilla is an HR and CRM software.",
  "summary": "Horilla is an HR and CRM software. From 1.3.1 until 1.6.0, the media-serving view in base/views.py joins an attacker-controlled media path to MEDIA_ROOT with os.path.join without containment validation, allowing encoded traversal segments to escape the media directory. The view also trusts the attacker-controlled Referer header when deciding whether authentication is required, so an unauthenticated attacker can select a public-page path and read filesystem files accessible to the application process. This issue is fixed in version 1.6.0.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N",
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
      "url": "https://github.com/horilla/horilla-hr/security/advisories/GHSA-vrm5-xwxp-65xr",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-97393",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-97393"
    },
    {
      "kind": "patch",
      "url": "https://github.com/horilla/horilla-hr/commit/67ac2056813ee95d4c4a0bfe7c0124a361cb6c48",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/horilla/horilla-hr/releases/tag/1.6.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-10T19:22:06.957Z",
  "updatedAt": "2026-12-11T15:19:51.383Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# Horilla is an HR and CRM software\.

- **ID**: CVE\-2026\-97393
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-10

## 原文

Horilla is an HR and CRM software\. From 1\.3\.1 until 1\.6\.0, the media\-serving view in base/views\.py joins an attacker\-controlled media path to MEDIA\_ROOT with os\.path\.join without containment validation, allowing encoded traversal segments to escape the media directory\. The view also trusts the attacker\-controlled Referer header when deciding whether authentication is required, so an unauthenticated attacker can select a public\-page path and read filesystem files accessible to the application process\. This issue is fixed in version 1\.6\.0\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/horilla/horilla-hr/security/advisories/GHSA-vrm5-xwxp-65xr>)
- [NVD CVE\-2026\-97393](<https://nvd.nist.gov/vuln/detail/CVE-2026-97393>)
- [修正 \(github\.com\)](<https://github.com/horilla/horilla-hr/commit/67ac2056813ee95d4c4a0bfe7c0124a361cb6c48>)
- [github\.com](<https://github.com/horilla/horilla-hr/releases/tag/1.6.0>)
