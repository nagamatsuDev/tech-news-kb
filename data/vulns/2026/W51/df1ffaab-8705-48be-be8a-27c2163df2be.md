---
{
  "uuid": "df1ffaab-8705-48be-be8a-27c2163df2be",
  "ids": [
    "CVE-2026-150520"
  ],
  "title": "Inefficient Algorithmic Complexity vulnerability in absinthe-graphql absinthe allows an unauthenticated attacker to cause a denial of ser...",
  "summary": "Inefficient Algorithmic Complexity vulnerability in absinthe-graphql absinthe allows an unauthenticated attacker to cause a denial of service via a GraphQL document with a very long field, argument or directive name.\n\nThe adapters convert every field, argument and directive name of a document. Absinthe.Adapter.LanguageConventions (the default) and Absinthe.Adapter.Underscore call Macro.underscore/1, and Absinthe.Utils.camelize/2 calls Macro.camelize/1. Both functions take time quadratic in the length of the name, and so do the adapter clauses that strip leading underscores. Absinthe.Phase.Schema converts each name once, and FieldsOnCorrectType converts the name of an unknown field two more times to suggest other fields. A name is one token, so the token_limit option does not bound its length.\n\nThis issue affects absinthe: from 0.1.0 before 1.14.0.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.7,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://github.com/absinthe-graphql/absinthe/security/advisories/GHSA-4p7w-7mqv-vjp7",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-150520",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-150520"
    },
    {
      "kind": "patch",
      "url": "https://github.com/absinthe-graphql/absinthe/commit/40d96dd3afa09b380000fc92cb9a152200271d4d",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/absinthe-graphql/absinthe/commit/4274164da6ce261544c73be8f9f649c8ec946c98",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://cna.erlef.org/cves/CVE-2026-150520.html",
      "host": "cna.erlef.org",
      "label": "cna.erlef.org"
    },
    {
      "kind": "reference",
      "url": "https://osv.dev/vulnerability/EEF-CVE-2026-150520",
      "host": "osv.dev",
      "label": "osv.dev"
    }
  ],
  "publishedAt": "2026-12-17T15:24:08.307Z",
  "updatedAt": "2026-12-18T23:22:45.910Z",
  "firstSeenAt": "2026-12-18T01:55:48.051Z",
  "week": "2026-W51"
}
---

# Inefficient Algorithmic Complexity vulnerability in absinthe\-graphql absinthe allows an unauthenticated attacker to cause a denial of ser\.\.\.

- **ID**: CVE\-2026\-150520
- **危険度**: High（重要） (CVSS 8.7)
- **公開**: 2026-12-17

## 原文

Inefficient Algorithmic Complexity vulnerability in absinthe\-graphql absinthe allows an unauthenticated attacker to cause a denial of service via a GraphQL document with a very long field, argument or directive name\.
  
The adapters convert every field, argument and directive name of a document\. Absinthe\.Adapter\.LanguageConventions \(the default\) and Absinthe\.Adapter\.Underscore call Macro\.underscore/1, and Absinthe\.Utils\.camelize/2 calls Macro\.camelize/1\. Both functions take time quadratic in the length of the name, and so do the adapter clauses that strip leading underscores\. Absinthe\.Phase\.Schema converts each name once, and FieldsOnCorrectType converts the name of an unknown field two more times to suggest other fields\. A name is one token, so the token\_limit option does not bound its length\.
  
This issue affects absinthe\: from 0\.1\.0 before 1\.14\.0\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/absinthe-graphql/absinthe/security/advisories/GHSA-4p7w-7mqv-vjp7>)
- [NVD CVE\-2026\-150520](<https://nvd.nist.gov/vuln/detail/CVE-2026-150520>)
- [修正 \(github\.com\)](<https://github.com/absinthe-graphql/absinthe/commit/40d96dd3afa09b380000fc92cb9a152200271d4d>)
- [修正 \(github\.com\)](<https://github.com/absinthe-graphql/absinthe/commit/4274164da6ce261544c73be8f9f649c8ec946c98>)
- [cna\.erlef\.org](<https://cna.erlef.org/cves/CVE-2026-150520.html>)
- [osv\.dev](<https://osv.dev/vulnerability/EEF-CVE-2026-150520>)
