---
{
  "uuid": "f0c9abcf-8c06-4ede-badd-0e0d490f3757",
  "ids": [
    "CVE-2026-125333",
    "GHSA-6cv4-p8m7-4r25"
  ],
  "title": "Forge: ReDoS in forge.http response header and cookie trimming",
  "summary": "`forge.http` trims response header and `Set-Cookie` values with the regular expression `/\\s*$/`, which takes quadratic time on a long run of whitespace followed by another character. A server or on-path attacker can block a `forge.http` client for minutes with one large response header. Fixed in node-forge 1.4.3. ### Details `_trimString()` in `lib/http.js` removes trailing whitespace with `str.replace(/\\s*$/, '')`. On a string of n whitespace characters followed by a non-whitespace character, the regular expression engine tries a match at each of the n positions and scans the rest of the run",
  "translation": "none",
  "severity": "medium",
  "cvssScore": 5.9,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:H",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "npm",
      "name": "node-forge",
      "vulnerableRange": ">= 0.1.2, <= 1.4.2",
      "fixedVersion": "1.4.3"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/digitalbazaar/forge/security/advisories/GHSA-6cv4-p8m7-4r25",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-125333",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-125333"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-6cv4-p8m7-4r25",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-6cv4-p8m7-4r25"
    },
    {
      "kind": "patch",
      "url": "https://github.com/digitalbazaar/forge/pull/1169",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/digitalbazaar/forge/commit/326a4d0903ee46358bc849a5c3fd96d9c21489bd",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/digitalbazaar/forge/releases/tag/v1.4.3",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-11-10T21:16:22Z",
  "updatedAt": "2026-11-30T17:48:43Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# Forge\: ReDoS in forge\.http response header and cookie trimming

- **ID**: CVE\-2026\-125333 / GHSA\-6cv4\-p8m7\-4r25
- **危険度**: Medium（警告） (CVSS 5.9)
- **言語**: JavaScript/TypeScript
- **パッケージ**: npm/node\-forge &gt;\= 0\.1\.2, &lt;\= 1\.4\.2 → 1\.4\.3
- **公開**: 2026-11-10

## 原文

\`forge\.http\` trims response header and \`Set\-Cookie\` values with the regular expression \`/\\s\*\$/\`, which takes quadratic time on a long run of whitespace followed by another character\. A server or on\-path attacker can block a \`forge\.http\` client for minutes with one large response header\. Fixed in node\-forge 1\.4\.3\. \#\#\# Details \`\_trimString\(\)\` in \`lib/http\.js\` removes trailing whitespace with \`str\.replace\(/\\s\*\$/, ''\)\`\. On a string of n whitespace characters followed by a non\-whitespace character, the regular expression engine tries a match at each of the n positions and scans the rest of the run

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/digitalbazaar/forge/security/advisories/GHSA-6cv4-p8m7-4r25>)
- [NVD CVE\-2026\-125333](<https://nvd.nist.gov/vuln/detail/CVE-2026-125333>)
- [GitHub Advisory GHSA\-6cv4\-p8m7\-4r25](<https://github.com/advisories/GHSA-6cv4-p8m7-4r25>)
- [修正 \(github\.com\)](<https://github.com/digitalbazaar/forge/pull/1169>)
- [修正 \(github\.com\)](<https://github.com/digitalbazaar/forge/commit/326a4d0903ee46358bc849a5c3fd96d9c21489bd>)
- [github\.com](<https://github.com/digitalbazaar/forge/releases/tag/v1.4.3>)
