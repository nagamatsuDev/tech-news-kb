---
{
  "uuid": "6eacfd40-82ae-4562-ab34-abdddb71e54c",
  "ids": [
    "CVE-2026-138079"
  ],
  "title": "A security vulnerability has been detected in TencentCloud Octop up to 1.0.3b7.",
  "summary": "A security vulnerability has been detected in TencentCloud Octop up to 1.0.3b7. Affected by this vulnerability is the function _workspace_io_path of the file src/octop/api/routers/workspace.py of the component Workspace File API. The manipulation of the argument path leads to path traversal. The attack may be initiated remotely. Upgrading to version 1.0.3b8 addresses this issue. The identifier of the patch is 5670016f1259405f1ffa0876bdbf8a44190adb25. Upgrading the affected component is advised.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.4,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:L/I:L/A:L",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-138079",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-138079"
    },
    {
      "kind": "patch",
      "url": "https://github.com/TencentCloud/Octop/commit/5670016f1259405f1ffa0876bdbf8a44190adb25",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/TencentCloud/Octop/pull/3050",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/TencentCloud/Octop/",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/TencentCloud/Octop/issues/2733",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/TencentCloud/Octop/releases/tag/v1.0.3b8",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-138079",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1069099",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-11-28T20:17:50.537Z",
  "updatedAt": "2026-11-28T20:17:50.690Z",
  "firstSeenAt": "2026-11-30T03:56:08.693Z",
  "week": "2026-W48"
}
---

# A security vulnerability has been detected in TencentCloud Octop up to 1\.0\.3b7\.

- **ID**: CVE\-2026\-138079
- **危険度**: High（重要） (CVSS 7.4)
- **公開**: 2026-11-28

## 原文

A security vulnerability has been detected in TencentCloud Octop up to 1\.0\.3b7\. Affected by this vulnerability is the function \_workspace\_io\_path of the file src/octop/api/routers/workspace\.py of the component Workspace File API\. The manipulation of the argument path leads to path traversal\. The attack may be initiated remotely\. Upgrading to version 1\.0\.3b8 addresses this issue\. The identifier of the patch is 5670016f1259405f1ffa0876bdbf8a44190adb25\. Upgrading the affected component is advised\.

## リンク

- [NVD CVE\-2026\-138079](<https://nvd.nist.gov/vuln/detail/CVE-2026-138079>)
- [修正 \(github\.com\)](<https://github.com/TencentCloud/Octop/commit/5670016f1259405f1ffa0876bdbf8a44190adb25>)
- [修正 \(github\.com\)](<https://github.com/TencentCloud/Octop/pull/3050>)
- [github\.com](<https://github.com/TencentCloud/Octop/>)
- [github\.com](<https://github.com/TencentCloud/Octop/issues/2733>)
- [github\.com](<https://github.com/TencentCloud/Octop/releases/tag/v1.0.3b8>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-138079>)
- [vuldb\.com](<https://vuldb.com/submit/1069099>)
