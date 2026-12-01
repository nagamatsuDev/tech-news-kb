---
{
  "uuid": "d08b79a9-c271-4aad-a6bf-e5ddb2bb58c2",
  "ids": [
    "CVE-2026-69211",
    "GHSA-7qh7-rghh-698h"
  ],
  "title": "http4s: Set-Cookie rendering does not escape attribute delimiters",
  "summary": "## Summary `ResponseCookie.render` writes the cookie `name`, `content`, `domain`, `path`, and `extension` fields verbatim, with no sanitization of `;` or control characters. An application that places attacker-controlled data into any of these fields lets the attacker inject additional cookie attributes (`Domain=`, `Path=`, `SameSite=None`, etc.) by embedding `; `, widening a cookie's scope or downgrading its protections. ## Impact Cookie attribute injection: scope widening (`Domain`), `SameSite` downgrade, or overriding security-relevant attributes for applications that render attacker-influe",
  "translation": "none",
  "severity": "medium",
  "cvssScore": 4.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:L/I:L/A:N",
  "os": [],
  "languages": [
    "Java/Kotlin"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "Maven",
      "name": "org.http4s:http4s-core_2.12",
      "vulnerableRange": "< 0.23.35",
      "fixedVersion": "0.23.35"
    },
    {
      "ecosystem": "Maven",
      "name": "org.http4s:http4s-core_2.13",
      "vulnerableRange": "< 0.23.35",
      "fixedVersion": "0.23.35"
    },
    {
      "ecosystem": "Maven",
      "name": "org.http4s:http4s-core_3",
      "vulnerableRange": "< 0.23.35",
      "fixedVersion": "0.23.35"
    },
    {
      "ecosystem": "Maven",
      "name": "org.http4s:http4s-core_2.13",
      "vulnerableRange": ">= 1.0.0-M2, < 1.0.0-M47",
      "fixedVersion": "1.0.0-M47"
    },
    {
      "ecosystem": "Maven",
      "name": "org.http4s:http4s-core_3",
      "vulnerableRange": ">= 1.0.0-M2, < 1.0.0-M47",
      "fixedVersion": "1.0.0-M47"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/http4s/http4s/security/advisories/GHSA-7qh7-rghh-698h",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69211",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-69211"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-7qh7-rghh-698h",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-7qh7-rghh-698h"
    },
    {
      "kind": "patch",
      "url": "https://github.com/http4s/http4s/commit/5c8e69ac0f4a2fe03c3481dccd74101cd2e2a890",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/http4s/http4s/releases/tag/v0.23.35",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/http4s/http4s/releases/tag/v1.0.0-M47",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-11-30T18:09:38Z",
  "updatedAt": "2026-11-30T18:09:40Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# http4s\: Set\-Cookie rendering does not escape attribute delimiters

- **ID**: CVE\-2026\-69211 / GHSA\-7qh7\-rghh\-698h
- **危険度**: Medium（警告） (CVSS 4.8)
- **言語**: Java/Kotlin
- **パッケージ**: Maven/org\.http4s\:http4s\-core\_2\.12 &lt; 0\.23\.35 → 0\.23\.35, Maven/org\.http4s\:http4s\-core\_2\.13 &lt; 0\.23\.35 → 0\.23\.35, Maven/org\.http4s\:http4s\-core\_3 &lt; 0\.23\.35 → 0\.23\.35, Maven/org\.http4s\:http4s\-core\_2\.13 &gt;\= 1\.0\.0\-M2, &lt; 1\.0\.0\-M47 → 1\.0\.0\-M47, Maven/org\.http4s\:http4s\-core\_3 &gt;\= 1\.0\.0\-M2, &lt; 1\.0\.0\-M47 → 1\.0\.0\-M47
- **公開**: 2026-11-30

## 原文

\#\# Summary \`ResponseCookie\.render\` writes the cookie \`name\`, \`content\`, \`domain\`, \`path\`, and \`extension\` fields verbatim, with no sanitization of \`;\` or control characters\. An application that places attacker\-controlled data into any of these fields lets the attacker inject additional cookie attributes \(\`Domain\=\`, \`Path\=\`, \`SameSite\=None\`, etc\.\) by embedding \`; \`, widening a cookie's scope or downgrading its protections\. \#\# Impact Cookie attribute injection\: scope widening \(\`Domain\`\), \`SameSite\` downgrade, or overriding security\-relevant attributes for applications that render attacker\-influe

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/http4s/http4s/security/advisories/GHSA-7qh7-rghh-698h>)
- [NVD CVE\-2026\-69211](<https://nvd.nist.gov/vuln/detail/CVE-2026-69211>)
- [GitHub Advisory GHSA\-7qh7\-rghh\-698h](<https://github.com/advisories/GHSA-7qh7-rghh-698h>)
- [修正 \(github\.com\)](<https://github.com/http4s/http4s/commit/5c8e69ac0f4a2fe03c3481dccd74101cd2e2a890>)
- [github\.com](<https://github.com/http4s/http4s/releases/tag/v0.23.35>)
- [github\.com](<https://github.com/http4s/http4s/releases/tag/v1.0.0-M47>)
