---
{
  "uuid": "3a4a19ff-c9c3-4e59-bd8c-7bb92fa7fbda",
  "ids": [
    "CVE-2026-141957"
  ],
  "title": "Joomla Extension - extensionsforjoomla.com - Unauthenticated unrestricted file upload in custom fields in VikAppointments extension 1.0.0...",
  "summary": "Joomla Extension - extensionsforjoomla.com - Unauthenticated unrestricted file upload in custom fields in VikAppointments extension 1.0.0-1.7.11 - The file upload custom field in the booking form and the order fields update task did not block dangerous file extensions, allowing unauthenticated users to upload executable files when the allowed extensions are configured permissively.",
  "translation": "none",
  "severity": "critical",
  "cvssScore": 9.5,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [],
  "languages": [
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141957",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-141957"
    },
    {
      "kind": "reference",
      "url": "https://extensionsforjoomla.com/components-modules/vik-appointments",
      "host": "extensionsforjoomla.com",
      "label": "extensionsforjoomla.com"
    },
    {
      "kind": "reference",
      "url": "https://extensionsforjoomla.com/vikapi/changelog/vap/1.7.12",
      "host": "extensionsforjoomla.com",
      "label": "extensionsforjoomla.com"
    }
  ],
  "publishedAt": "2026-12-10T10:17:30.667Z",
  "updatedAt": "2026-12-10T10:17:30.667Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# Joomla Extension \- extensionsforjoomla\.com \- Unauthenticated unrestricted file upload in custom fields in VikAppointments extension 1\.0\.0\.\.\.

- **ID**: CVE\-2026\-141957
- **危険度**: Critical（緊急） (CVSS 9.5)
- **言語**: PHP
- **公開**: 2026-12-10

## 原文

Joomla Extension \- extensionsforjoomla\.com \- Unauthenticated unrestricted file upload in custom fields in VikAppointments extension 1\.0\.0\-1\.7\.11 \- The file upload custom field in the booking form and the order fields update task did not block dangerous file extensions, allowing unauthenticated users to upload executable files when the allowed extensions are configured permissively\.

## リンク

- [NVD CVE\-2026\-141957](<https://nvd.nist.gov/vuln/detail/CVE-2026-141957>)
- [extensionsforjoomla\.com](<https://extensionsforjoomla.com/components-modules/vik-appointments>)
- [extensionsforjoomla\.com](<https://extensionsforjoomla.com/vikapi/changelog/vap/1.7.12>)
