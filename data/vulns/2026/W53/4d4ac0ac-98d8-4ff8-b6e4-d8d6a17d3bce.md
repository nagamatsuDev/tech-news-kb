---
{
  "uuid": "4d4ac0ac-98d8-4ff8-b6e4-d8d6a17d3bce",
  "ids": [
    "CVE-2026-159085",
    "GHSA-2c5r-wgj8-9fr5"
  ],
  "title": "Forge: pem.decode() reads a different PEM message than other parsers",
  "summary": "### Summary For some PEM strings with more than one message or body, `pem.decode()` skipped the first message and returned a later one with the same label, while OpenSSL and Node.js read the first one. An application that checks a certificate or CSR with node-forge and then passes the same PEM string to another parser can use one that was not checked. Fixed in node-forge 1.5.0. ### Details There were three cases: - The optional headers of a message could extend past its END line. With a complete first message, then a blank line, another body and an END line, the whole first message was read as",
  "translation": "none",
  "severity": "low",
  "cvssScore": 3.7,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:L/A:N",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "npm",
      "name": "node-forge",
      "vulnerableRange": "< 1.5.0",
      "fixedVersion": "1.5.0"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/digitalbazaar/forge/security/advisories/GHSA-2c5r-wgj8-9fr5",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159085",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-159085"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-2c5r-wgj8-9fr5",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-2c5r-wgj8-9fr5"
    },
    {
      "kind": "patch",
      "url": "https://github.com/digitalbazaar/forge/commit/b03ae9c3bcfe58ed54e3f329a4c77354cbac2fdd",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/digitalbazaar/forge/releases/tag/v1.5.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-30T00:50:51Z",
  "updatedAt": "2026-12-30T00:50:54Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# Forge\: pem\.decode\(\) reads a different PEM message than other parsers

- **ID**: CVE\-2026\-159085 / GHSA\-2c5r\-wgj8\-9fr5
- **危険度**: Low（注意） (CVSS 3.7)
- **言語**: JavaScript/TypeScript
- **パッケージ**: npm/node\-forge &lt; 1\.5\.0 → 1\.5\.0
- **公開**: 2026-12-30

## 原文

\#\#\# Summary For some PEM strings with more than one message or body, \`pem\.decode\(\)\` skipped the first message and returned a later one with the same label, while OpenSSL and Node\.js read the first one\. An application that checks a certificate or CSR with node\-forge and then passes the same PEM string to another parser can use one that was not checked\. Fixed in node\-forge 1\.5\.0\. \#\#\# Details There were three cases\: \- The optional headers of a message could extend past its END line\. With a complete first message, then a blank line, another body and an END line, the whole first message was read as

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/digitalbazaar/forge/security/advisories/GHSA-2c5r-wgj8-9fr5>)
- [NVD CVE\-2026\-159085](<https://nvd.nist.gov/vuln/detail/CVE-2026-159085>)
- [GitHub Advisory GHSA\-2c5r\-wgj8\-9fr5](<https://github.com/advisories/GHSA-2c5r-wgj8-9fr5>)
- [修正 \(github\.com\)](<https://github.com/digitalbazaar/forge/commit/b03ae9c3bcfe58ed54e3f329a4c77354cbac2fdd>)
- [github\.com](<https://github.com/digitalbazaar/forge/releases/tag/v1.5.0>)
