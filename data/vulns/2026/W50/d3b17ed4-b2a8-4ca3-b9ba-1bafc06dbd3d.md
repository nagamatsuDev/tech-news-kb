---
{
  "uuid": "d3b17ed4-b2a8-4ca3-b9ba-1bafc06dbd3d",
  "ids": [
    "CVE-2026-84453"
  ],
  "title": "PicPeak is an open-source, self-hosted photo and video gallery platform for photographers and events.",
  "summary": "PicPeak is an open-source, self-hosted photo and video gallery platform for photographers and events. Prior to 3.45.1 and 3.89.0-beta.0, an administrator with photos.upload permission can supply an unsanitized filename to POST /api/admin/photos/:eventId/chunked-upload/init in backend/src/routes/adminPhotos.js. The initializeUpload() function in backend/src/services/chunkedUploadService.js stores req.body.filename without sanitization. When POST /api/admin/photos/:eventId/chunked-upload/:uploadId/complete invokes completeUpload(), path.join(tempDir, uploadMeta.filename) permits traversal outside the temporary merge directory. Attacker-controlled upload contents can overwrite files writable by the application, including public logos or the .env configuration file, with credential exposure on restart or code execution possible in source deployments when route files are overwritten. This issue is fixed in versions 3.45.1 and 3.89.0-beta.0.",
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
      "url": "https://github.com/PicPeak/picpeak/security/advisories/GHSA-pc72-jf53-w28j",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-84453",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-84453"
    },
    {
      "kind": "patch",
      "url": "https://github.com/PicPeak/picpeak/commit/31bc01cb4bbf65b48b3a5c3c94ad35e487df9fcc",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/PicPeak/picpeak/commit/dcfcb67f9b2b6294b1ae033f7d0b707b0749a28a",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/PicPeak/picpeak/pull/811",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/PicPeak/picpeak/releases/tag/v3.45.1",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/PicPeak/picpeak/releases/tag/v3.89.0-beta.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-09T20:30:47.527Z",
  "updatedAt": "2026-12-09T21:41:51.653Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# PicPeak is an open\-source, self\-hosted photo and video gallery platform for photographers and events\.

- **ID**: CVE\-2026\-84453
- **危険度**: High（重要） (CVSS 8.7)
- **公開**: 2026-12-09

## 原文

PicPeak is an open\-source, self\-hosted photo and video gallery platform for photographers and events\. Prior to 3\.45\.1 and 3\.89\.0\-beta\.0, an administrator with photos\.upload permission can supply an unsanitized filename to POST /api/admin/photos/\:eventId/chunked\-upload/init in backend/src/routes/adminPhotos\.js\. The initializeUpload\(\) function in backend/src/services/chunkedUploadService\.js stores req\.body\.filename without sanitization\. When POST /api/admin/photos/\:eventId/chunked\-upload/\:uploadId/complete invokes completeUpload\(\), path\.join\(tempDir, uploadMeta\.filename\) permits traversal outside the temporary merge directory\. Attacker\-controlled upload contents can overwrite files writable by the application, including public logos or the \.env configuration file, with credential exposure on restart or code execution possible in source deployments when route files are overwritten\. This issue is fixed in versions 3\.45\.1 and 3\.89\.0\-beta\.0\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/PicPeak/picpeak/security/advisories/GHSA-pc72-jf53-w28j>)
- [NVD CVE\-2026\-84453](<https://nvd.nist.gov/vuln/detail/CVE-2026-84453>)
- [修正 \(github\.com\)](<https://github.com/PicPeak/picpeak/commit/31bc01cb4bbf65b48b3a5c3c94ad35e487df9fcc>)
- [修正 \(github\.com\)](<https://github.com/PicPeak/picpeak/commit/dcfcb67f9b2b6294b1ae033f7d0b707b0749a28a>)
- [修正 \(github\.com\)](<https://github.com/PicPeak/picpeak/pull/811>)
- [github\.com](<https://github.com/PicPeak/picpeak/releases/tag/v3.45.1>)
- [github\.com](<https://github.com/PicPeak/picpeak/releases/tag/v3.89.0-beta.0>)
