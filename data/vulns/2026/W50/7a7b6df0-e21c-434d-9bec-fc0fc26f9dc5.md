---
{
  "uuid": "7a7b6df0-e21c-434d-9bec-fc0fc26f9dc5",
  "ids": [
    "CVE-2026-85280",
    "GHSA-hwp8-w8pv-xq8f"
  ],
  "title": "go-openapi swag provides utility packages used by go-openapi projects.",
  "summary": "go-openapi swag provides utility packages used by go-openapi projects. Prior to 0.27.1, yamlutils.YAMLToJSON repeatedly expands the subtree referenced by each YAML alias without bounding cumulative alias expansion, and its yamlNode AliasNode handling re-walks and re-expands the aliased node tree on every reference rather than memoizing resolved aliases. An unauthenticated attacker who can supply YAML to an application that uses YAMLToJSON directly or through a go-openapi or go-swagger consumer can submit a compact chain of anchors whose repeated aliases expand disproportionately, exhausting resources and causing a fatal runtime error that terminates the process and its in-flight requests. This issue is fixed in 0.27.1.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.2,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd",
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/go-openapi/swag/security/advisories/GHSA-hwp8-w8pv-xq8f",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85280",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-85280"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-hwp8-w8pv-xq8f",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-hwp8-w8pv-xq8f"
    },
    {
      "kind": "patch",
      "url": "https://github.com/go-openapi/swag/commit/bba3dcff9adadd0fcfc5a4c424828865baa95ba5",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/go-openapi/swag/pull/220",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/go-openapi/swag/releases/tag/v0.27.1",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-10T23:17:33.220Z",
  "updatedAt": "2026-12-18T21:27:13.310Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# go\-openapi swag provides utility packages used by go\-openapi projects\.

- **ID**: CVE\-2026\-85280 / GHSA\-hwp8\-w8pv\-xq8f
- **危険度**: High（重要） (CVSS 8.2)
- **公開**: 2026-12-10

## 原文

go\-openapi swag provides utility packages used by go\-openapi projects\. Prior to 0\.27\.1, yamlutils\.YAMLToJSON repeatedly expands the subtree referenced by each YAML alias without bounding cumulative alias expansion, and its yamlNode AliasNode handling re\-walks and re\-expands the aliased node tree on every reference rather than memoizing resolved aliases\. An unauthenticated attacker who can supply YAML to an application that uses YAMLToJSON directly or through a go\-openapi or go\-swagger consumer can submit a compact chain of anchors whose repeated aliases expand disproportionately, exhausting resources and causing a fatal runtime error that terminates the process and its in\-flight requests\. This issue is fixed in 0\.27\.1\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/go-openapi/swag/security/advisories/GHSA-hwp8-w8pv-xq8f>)
- [NVD CVE\-2026\-85280](<https://nvd.nist.gov/vuln/detail/CVE-2026-85280>)
- [GitHub Advisory GHSA\-hwp8\-w8pv\-xq8f](<https://github.com/advisories/GHSA-hwp8-w8pv-xq8f>)
- [修正 \(github\.com\)](<https://github.com/go-openapi/swag/commit/bba3dcff9adadd0fcfc5a4c424828865baa95ba5>)
- [修正 \(github\.com\)](<https://github.com/go-openapi/swag/pull/220>)
- [github\.com](<https://github.com/go-openapi/swag/releases/tag/v0.27.1>)
