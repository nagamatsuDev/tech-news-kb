---
{
  "uuid": "9ef9bdfe-eddd-4a8e-b009-b587fbaa0581",
  "ids": [
    "CVE-2026-161555"
  ],
  "title": "OpenClaw through 2026.12.23 contains an improper access control vulnerability in OpenShellFsBridge that allows sandboxed agents to access...",
  "summary": "OpenClaw through 2026.12.23 contains an improper access control vulnerability in OpenShellFsBridge that allows sandboxed agents to access host-only .git and hooks directories by bypassing mirror exclusions. Attackers can read host Git credentials and history or write .git/config and Git hook files that execute as the operator when host Git commands run.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.2,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:L/UI:R/S:C/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161555",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-161555"
    },
    {
      "kind": "patch",
      "url": "https://github.com/openclaw/openclaw/commit/22664e7f80372a1cbcd144b7c8e81805a43cda1b",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/openclaw/openclaw/pull/233642",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/openclaw/openclaw/blob/v2026.12.23/extensions/openshell/src/backend.ts#L576-L613",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/openclaw/openclaw/blob/v2026.12.23/extensions/openshell/src/fs-bridge.ts#L276-L300",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/openclaw/openclaw/blob/v2026.12.23/extensions/openshell/src/fs-bridge.ts#L53-L100",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/openclaw/openclaw/blob/v2026.12.23/extensions/openshell/src/mirror.ts#L14-L16",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/openclaw-through-2026.12.23-sandbox-escape-via-openshell-mirror-file-tools",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-29T12:19:27.020Z",
  "updatedAt": "2026-12-29T13:18:12.457Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# OpenClaw through 2026\.12\.23 contains an improper access control vulnerability in OpenShellFsBridge that allows sandboxed agents to access\.\.\.

- **ID**: CVE\-2026\-161555
- **危険度**: High（重要） (CVSS 8.2)
- **公開**: 2026-12-29

## 原文

OpenClaw through 2026\.12\.23 contains an improper access control vulnerability in OpenShellFsBridge that allows sandboxed agents to access host\-only \.git and hooks directories by bypassing mirror exclusions\. Attackers can read host Git credentials and history or write \.git/config and Git hook files that execute as the operator when host Git commands run\.

## リンク

- [NVD CVE\-2026\-161555](<https://nvd.nist.gov/vuln/detail/CVE-2026-161555>)
- [修正 \(github\.com\)](<https://github.com/openclaw/openclaw/commit/22664e7f80372a1cbcd144b7c8e81805a43cda1b>)
- [修正 \(github\.com\)](<https://github.com/openclaw/openclaw/pull/233642>)
- [github\.com](<https://github.com/openclaw/openclaw/blob/v2026.12.23/extensions/openshell/src/backend.ts#L576-L613>)
- [github\.com](<https://github.com/openclaw/openclaw/blob/v2026.12.23/extensions/openshell/src/fs-bridge.ts#L276-L300>)
- [github\.com](<https://github.com/openclaw/openclaw/blob/v2026.12.23/extensions/openshell/src/fs-bridge.ts#L53-L100>)
- [github\.com](<https://github.com/openclaw/openclaw/blob/v2026.12.23/extensions/openshell/src/mirror.ts#L14-L16>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/openclaw-through-2026.12.23-sandbox-escape-via-openshell-mirror-file-tools>)
