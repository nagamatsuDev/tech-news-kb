---
{
  "uuid": "4cad2afd-6ae7-461f-ad58-5f45c52bdbc7",
  "ids": [
    "CVE-2026-102889"
  ],
  "title": "Ferret is a declarative-first, expression-oriented embedded language and runtime for data automation.",
  "summary": "Ferret is a declarative-first, expression-oriented embedded language and runtime for data automation. In versions 2.0.0-alpha.30 through 2.0.0-alpha.33, Ferret's default FQL HTTP policy permits requests to loopback and private-network services. An attacker who controls a query or the URL it uses can send requests from the embedding server and read responses from otherwise unreachable services. The HTTP destination checks exist but default settings permit local and private destinations. Version 2.0.0-alpha.34 fixes the issue.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.8,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:N/SC:H/SI:L/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://github.com/MontFerret/ferret/security/advisories/GHSA-ch6m-68q4-4q4g",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102889",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-102889"
    },
    {
      "kind": "patch",
      "url": "https://github.com/MontFerret/ferret/commit/6b5fc6fb232c5cd468a88b3037cdd811ba15aa16",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/MontFerret/ferret/releases/tag/v2.0.0-alpha.34",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-24T01:18:02.177Z",
  "updatedAt": "2026-12-24T01:18:02.177Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# Ferret is a declarative\-first, expression\-oriented embedded language and runtime for data automation\.

- **ID**: CVE\-2026\-102889
- **危険度**: High（重要） (CVSS 7.8)
- **公開**: 2026-12-24

## 原文

Ferret is a declarative\-first, expression\-oriented embedded language and runtime for data automation\. In versions 2\.0\.0\-alpha\.30 through 2\.0\.0\-alpha\.33, Ferret's default FQL HTTP policy permits requests to loopback and private\-network services\. An attacker who controls a query or the URL it uses can send requests from the embedding server and read responses from otherwise unreachable services\. The HTTP destination checks exist but default settings permit local and private destinations\. Version 2\.0\.0\-alpha\.34 fixes the issue\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/MontFerret/ferret/security/advisories/GHSA-ch6m-68q4-4q4g>)
- [NVD CVE\-2026\-102889](<https://nvd.nist.gov/vuln/detail/CVE-2026-102889>)
- [修正 \(github\.com\)](<https://github.com/MontFerret/ferret/commit/6b5fc6fb232c5cd468a88b3037cdd811ba15aa16>)
- [github\.com](<https://github.com/MontFerret/ferret/releases/tag/v2.0.0-alpha.34>)
