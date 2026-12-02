---
{
  "uuid": "8e2f698c-370e-4def-8acd-f18d3fc7b7bf",
  "ids": [
    "CVE-2026-140133"
  ],
  "title": "A vulnerability was determined in mcp-use up to 1.7.1.",
  "summary": "A vulnerability was determined in mcp-use up to 1.7.1. Affected by this vulnerability is the function _build_namespace of the file libraries/python/mcp_use/client/code_executor.py of the component CodeExecutor. Executing a manipulation of the argument code can lead to code injection. The attack can be launched remotely. The project maintainer explains, that the built-in Python sandbox executor is not meant for production use and users should rely on external sandbox providers.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/mcp-use/mcp-use/security/advisories/GHSA-j72j-pww4-gg46",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140133",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-140133"
    },
    {
      "kind": "reference",
      "url": "https://github.com/mcp-use/mcp-use/",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/mcp-use/mcp-use/issues/2816",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-140133",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1084774",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/446843",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-12-01T08:17:13.800Z",
  "updatedAt": "2026-12-01T14:18:20.957Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# A vulnerability was determined in mcp\-use up to 1\.7\.1\.

- **ID**: CVE\-2026\-140133
- **危険度**: High（重要） (CVSS 7.3)
- **言語**: Python
- **公開**: 2026-12-01

## 原文

A vulnerability was determined in mcp\-use up to 1\.7\.1\. Affected by this vulnerability is the function \_build\_namespace of the file libraries/python/mcp\_use/client/code\_executor\.py of the component CodeExecutor\. Executing a manipulation of the argument code can lead to code injection\. The attack can be launched remotely\. The project maintainer explains, that the built\-in Python sandbox executor is not meant for production use and users should rely on external sandbox providers\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/mcp-use/mcp-use/security/advisories/GHSA-j72j-pww4-gg46>)
- [NVD CVE\-2026\-140133](<https://nvd.nist.gov/vuln/detail/CVE-2026-140133>)
- [github\.com](<https://github.com/mcp-use/mcp-use/>)
- [github\.com](<https://github.com/mcp-use/mcp-use/issues/2816>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-140133>)
- [vuldb\.com](<https://vuldb.com/submit/1084774>)
- [vuldb\.com](<https://vuldb.com/vuln/446843>)
