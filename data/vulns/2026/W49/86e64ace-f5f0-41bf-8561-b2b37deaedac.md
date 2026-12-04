---
{
  "uuid": "86e64ace-f5f0-41bf-8561-b2b37deaedac",
  "ids": [
    "CVE-2026-142595",
    "GHSA-25v4-hrwm-qj9f"
  ],
  "title": "Mongoose: `sanitizeFilter` bypass via MongoDB internal top-level query operators such as `$_internalSchemaXor`",
  "summary": "### Summary Mongoose's `sanitizeFilter` option is meant to block query selector injection. Before this fix, it only refused four top-level operators by name: `$jsonSchema`, `$where`, `$expr` and `$text`. Any other top-level `$` operator was passed to MongoDB unchanged. That includes undocumented internal operators like `$_internalSchemaXor` and `$_internalSchemaCond`, which take sub-filters, and `sanitizeFilter` never inspected those sub-filters. An attacker who controls the keys of a query filter could use them to slip arbitrary query selectors like `$ne` or `$regex` past `sanitizeFilter`. ##",
  "translation": "none",
  "severity": "medium",
  "cvssScore": 6.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:L/A:N",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "npm",
      "name": "mongoose",
      "vulnerableRange": "< 6.13.13",
      "fixedVersion": "6.13.13"
    },
    {
      "ecosystem": "npm",
      "name": "mongoose",
      "vulnerableRange": ">= 7.0.0, < 7.8.14",
      "fixedVersion": "7.8.14"
    },
    {
      "ecosystem": "npm",
      "name": "mongoose",
      "vulnerableRange": ">= 8.0.0, < 8.24.10",
      "fixedVersion": "8.24.10"
    },
    {
      "ecosystem": "npm",
      "name": "mongoose",
      "vulnerableRange": ">= 9.0.0, < 9.12.2",
      "fixedVersion": "9.12.2"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/Automattic/mongoose/security/advisories/GHSA-25v4-hrwm-qj9f",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142595",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142595"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-25v4-hrwm-qj9f",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-25v4-hrwm-qj9f"
    },
    {
      "kind": "patch",
      "url": "https://github.com/Automattic/mongoose/commit/34e76947cc8a9ceb916c233aec01aea060bc3dba",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/Automattic/mongoose/commit/3e5f4c8b30ef42db1ab9f2794dc77c95f21d3835",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/Automattic/mongoose/commit/4627d2fc572a943ee7afe26a1bcebe493dbd2508",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Automattic/mongoose/releases/tag/7.8.14",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Automattic/mongoose/releases/tag/8.24.10",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Automattic/mongoose/releases/tag/9.12.2",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-04T00:05:04Z",
  "updatedAt": "2026-12-04T00:05:05Z",
  "firstSeenAt": "2026-12-04T11:25:46.745Z",
  "week": "2026-W49"
}
---

# Mongoose\: \`sanitizeFilter\` bypass via MongoDB internal top\-level query operators such as \`\$\_internalSchemaXor\`

- **ID**: CVE\-2026\-142595 / GHSA\-25v4\-hrwm\-qj9f
- **危険度**: Medium（警告） (CVSS 6.5)
- **言語**: JavaScript/TypeScript
- **パッケージ**: npm/mongoose &lt; 6\.13\.13 → 6\.13\.13, npm/mongoose &gt;\= 7\.0\.0, &lt; 7\.8\.14 → 7\.8\.14, npm/mongoose &gt;\= 8\.0\.0, &lt; 8\.24\.10 → 8\.24\.10, npm/mongoose &gt;\= 9\.0\.0, &lt; 9\.12\.2 → 9\.12\.2
- **公開**: 2026-12-04

## 原文

\#\#\# Summary Mongoose's \`sanitizeFilter\` option is meant to block query selector injection\. Before this fix, it only refused four top\-level operators by name\: \`\$jsonSchema\`, \`\$where\`, \`\$expr\` and \`\$text\`\. Any other top\-level \`\$\` operator was passed to MongoDB unchanged\. That includes undocumented internal operators like \`\$\_internalSchemaXor\` and \`\$\_internalSchemaCond\`, which take sub\-filters, and \`sanitizeFilter\` never inspected those sub\-filters\. An attacker who controls the keys of a query filter could use them to slip arbitrary query selectors like \`\$ne\` or \`\$regex\` past \`sanitizeFilter\`\. \#\#

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/Automattic/mongoose/security/advisories/GHSA-25v4-hrwm-qj9f>)
- [NVD CVE\-2026\-142595](<https://nvd.nist.gov/vuln/detail/CVE-2026-142595>)
- [GitHub Advisory GHSA\-25v4\-hrwm\-qj9f](<https://github.com/advisories/GHSA-25v4-hrwm-qj9f>)
- [修正 \(github\.com\)](<https://github.com/Automattic/mongoose/commit/34e76947cc8a9ceb916c233aec01aea060bc3dba>)
- [修正 \(github\.com\)](<https://github.com/Automattic/mongoose/commit/3e5f4c8b30ef42db1ab9f2794dc77c95f21d3835>)
- [修正 \(github\.com\)](<https://github.com/Automattic/mongoose/commit/4627d2fc572a943ee7afe26a1bcebe493dbd2508>)
- [github\.com](<https://github.com/Automattic/mongoose/releases/tag/7.8.14>)
- [github\.com](<https://github.com/Automattic/mongoose/releases/tag/8.24.10>)
- [github\.com](<https://github.com/Automattic/mongoose/releases/tag/9.12.2>)
