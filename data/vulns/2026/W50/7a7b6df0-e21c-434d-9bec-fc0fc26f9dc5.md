---
{
  "uuid": "7a7b6df0-e21c-434d-9bec-fc0fc26f9dc5",
  "ids": [
    "CVE-2026-85280",
    "GHSA-hwp8-w8pv-xq8f"
  ],
  "title": "go-openapi swag: Uncontrolled resource consumption via YAML anchor/alias expansion in YAMLToJSON (\"billion laughs\") (DoS)",
  "summary": "### Summary `yamlutils.YAMLToJSON` resolves YAML anchor/alias references by re-walking and re-expanding the aliased node tree on every reference (`yamlNode`, case `yaml.AliasNode`), rather than memoizing already-resolved aliases. A YAML document with a short chain of anchors, each does not benefit from the stdlib decoder's built-in max-nesting-depth guard (in place since Go 1.15). The same payload that crashes swag is rejected cleanly by `encoding/json.Unmarshal`. ### Impact Denial of Service: an unauthenticated remote attacker who can get a YAML document parsed by YAMLToJSON `(directly, or vi",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.2,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [],
  "languages": [
    "Go"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "Go",
      "name": "github.com/go-openapi/swag/yamlutils",
      "vulnerableRange": "<= 0.27.0",
      "fixedVersion": "0.27.1"
    }
  ],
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
  "updatedAt": "2026-12-11T22:14:24Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# go\-openapi swag\: Uncontrolled resource consumption via YAML anchor/alias expansion in YAMLToJSON \("billion laughs"\) \(DoS\)

- **ID**: CVE\-2026\-85280 / GHSA\-hwp8\-w8pv\-xq8f
- **危険度**: High（重要） (CVSS 8.2)
- **言語**: Go
- **パッケージ**: Go/github\.com/go\-openapi/swag/yamlutils &lt;\= 0\.27\.0 → 0\.27\.1
- **公開**: 2026-12-10

## 原文

\#\#\# Summary \`yamlutils\.YAMLToJSON\` resolves YAML anchor/alias references by re\-walking and re\-expanding the aliased node tree on every reference \(\`yamlNode\`, case \`yaml\.AliasNode\`\), rather than memoizing already\-resolved aliases\. A YAML document with a short chain of anchors, each does not benefit from the stdlib decoder's built\-in max\-nesting\-depth guard \(in place since Go 1\.15\)\. The same payload that crashes swag is rejected cleanly by \`encoding/json\.Unmarshal\`\. \#\#\# Impact Denial of Service\: an unauthenticated remote attacker who can get a YAML document parsed by YAMLToJSON \`\(directly, or vi

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/go-openapi/swag/security/advisories/GHSA-hwp8-w8pv-xq8f>)
- [NVD CVE\-2026\-85280](<https://nvd.nist.gov/vuln/detail/CVE-2026-85280>)
- [GitHub Advisory GHSA\-hwp8\-w8pv\-xq8f](<https://github.com/advisories/GHSA-hwp8-w8pv-xq8f>)
- [修正 \(github\.com\)](<https://github.com/go-openapi/swag/commit/bba3dcff9adadd0fcfc5a4c424828865baa95ba5>)
- [修正 \(github\.com\)](<https://github.com/go-openapi/swag/pull/220>)
- [github\.com](<https://github.com/go-openapi/swag/releases/tag/v0.27.1>)
