---
{
  "uuid": "0c18d1b8-75cb-4bbc-a9d3-6eca26dd84bb",
  "ids": [
    "GHSA-gcvg-jpfh-4xm8"
  ],
  "title": "code-server has unauthenticated remote code execution through the bundled Node.js Brotli decoder (CVE-2026-111497)",
  "summary": "### Summary This advisory covers code-server's exposure to CVE-2026-111497, an out-of-bounds write in the Brotli decoder bundled with Node.js. The vulnerable code is part of Node.js, not code-server. code-server is affected for two reasons: its standalone releases and Docker images bundle a vulnerable Node.js version, and its request handling lets unauthenticated requests reach that decoder. code-server registers `express.json()` and `express.urlencoded()` as global middleware in `src/node/routes/index.ts`, and `express.json()` in `src/node/vscodeSocket.ts`. With Express 5 and body-parser 2, t",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "npm",
      "name": "code-server",
      "vulnerableRange": "<= 4.141.0",
      "fixedVersion": "4.141.1"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/coder/code-server/security/advisories/GHSA-gcvg-jpfh-4xm8",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "vendor",
      "url": "https://nodejs.org/en/blog/vulnerability/october-2026-security-releases",
      "host": "nodejs.org",
      "label": "ベンダー発表 (nodejs.org)"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-gcvg-jpfh-4xm8",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-gcvg-jpfh-4xm8"
    },
    {
      "kind": "patch",
      "url": "https://github.com/coder/code-server/commit/777c493a9b3230a31f6a6cac5fe8ae510ace4fe7",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/coder/code-server/releases/tag/v4.141.1",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-29T23:22:19Z",
  "updatedAt": "2026-12-29T23:22:22Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# code\-server has unauthenticated remote code execution through the bundled Node\.js Brotli decoder \(CVE\-2026\-111497\)

- **ID**: GHSA\-gcvg\-jpfh\-4xm8
- **危険度**: High（重要） (CVSS 8.1)
- **言語**: JavaScript/TypeScript
- **パッケージ**: npm/code\-server &lt;\= 4\.141\.0 → 4\.141\.1
- **公開**: 2026-12-29

## 原文

\#\#\# Summary This advisory covers code\-server's exposure to CVE\-2026\-111497, an out\-of\-bounds write in the Brotli decoder bundled with Node\.js\. The vulnerable code is part of Node\.js, not code\-server\. code\-server is affected for two reasons\: its standalone releases and Docker images bundle a vulnerable Node\.js version, and its request handling lets unauthenticated requests reach that decoder\. code\-server registers \`express\.json\(\)\` and \`express\.urlencoded\(\)\` as global middleware in \`src/node/routes/index\.ts\`, and \`express\.json\(\)\` in \`src/node/vscodeSocket\.ts\`\. With Express 5 and body\-parser 2, t

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/coder/code-server/security/advisories/GHSA-gcvg-jpfh-4xm8>)
- [ベンダー発表 \(nodejs\.org\)](<https://nodejs.org/en/blog/vulnerability/october-2026-security-releases>)
- [GitHub Advisory GHSA\-gcvg\-jpfh\-4xm8](<https://github.com/advisories/GHSA-gcvg-jpfh-4xm8>)
- [修正 \(github\.com\)](<https://github.com/coder/code-server/commit/777c493a9b3230a31f6a6cac5fe8ae510ace4fe7>)
- [github\.com](<https://github.com/coder/code-server/releases/tag/v4.141.1>)
