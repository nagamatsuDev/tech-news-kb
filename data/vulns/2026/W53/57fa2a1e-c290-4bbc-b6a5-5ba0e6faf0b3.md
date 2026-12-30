---
{
  "uuid": "57fa2a1e-c290-4bbc-b6a5-5ba0e6faf0b3",
  "ids": [
    "CVE-2026-161993",
    "GHSA-fv35-hr65-fh5c"
  ],
  "title": "node-tar: Archive paths of repeated `c:` roots cost quadratic CPU on extraction",
  "summary": "### Summary Extraction strips leading roots from each entry path. Up to 7.5.24, `stripAbsolutePath` re-parses the whole remaining path for every 1-2 character root it removes, so a PAX `path` of repeated `c:` roots costs time quadratic in its length. On 7.5.22 a 414-byte gzipped archive blocked the event loop for 23 s. On 7.5.24 and 8.0.0 (2026-12-15, gzipped archive, async extraction, macOS, Node v24.18.0): | Path | 7.5.24 | 8.0.0 | |---|---|---| | control: one `c:` root, 32 KB | 4 ms | 5 ms | | `\"c:\"` x 16384 (32 KB, 190-byte archive) | **420 ms** | 2 ms | | `\"c:\"` x 32768 (64 KB, 223-byte a",
  "translation": "none",
  "severity": "medium",
  "cvssVector": "CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "npm",
      "name": "tar",
      "vulnerableRange": ">= 4.4.18, < 5.0.0",
      "fixedVersion": "8.0.0"
    },
    {
      "ecosystem": "npm",
      "name": "tar",
      "vulnerableRange": ">= 5.0.10, < 6.0.0",
      "fixedVersion": "8.0.0"
    },
    {
      "ecosystem": "npm",
      "name": "tar",
      "vulnerableRange": ">= 6.1.9, < 8.0.0",
      "fixedVersion": "8.0.0"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/isaacs/node-tar/security/advisories/GHSA-fv35-hr65-fh5c",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161993",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-161993"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-fv35-hr65-fh5c",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-fv35-hr65-fh5c"
    },
    {
      "kind": "patch",
      "url": "https://github.com/isaacs/node-tar/commit/8a0ce7a7a90bcc65bb7fdadc0fafbf526793f091",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/isaacs/node-tar/releases/tag/v8.0.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-29T23:41:53Z",
  "updatedAt": "2026-12-29T23:41:56Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# node\-tar\: Archive paths of repeated \`c\:\` roots cost quadratic CPU on extraction

- **ID**: CVE\-2026\-161993 / GHSA\-fv35\-hr65\-fh5c
- **危険度**: Medium（警告）
- **言語**: JavaScript/TypeScript
- **パッケージ**: npm/tar &gt;\= 4\.4\.18, &lt; 5\.0\.0 → 8\.0\.0, npm/tar &gt;\= 5\.0\.10, &lt; 6\.0\.0 → 8\.0\.0, npm/tar &gt;\= 6\.1\.9, &lt; 8\.0\.0 → 8\.0\.0
- **公開**: 2026-12-29

## 原文

\#\#\# Summary Extraction strips leading roots from each entry path\. Up to 7\.5\.24, \`stripAbsolutePath\` re\-parses the whole remaining path for every 1\-2 character root it removes, so a PAX \`path\` of repeated \`c\:\` roots costs time quadratic in its length\. On 7\.5\.22 a 414\-byte gzipped archive blocked the event loop for 23 s\. On 7\.5\.24 and 8\.0\.0 \(2026\-12\-15, gzipped archive, async extraction, macOS, Node v24\.18\.0\)\: \| Path \| 7\.5\.24 \| 8\.0\.0 \| \|\-\-\-\|\-\-\-\|\-\-\-\| \| control\: one \`c\:\` root, 32 KB \| 4 ms \| 5 ms \| \| \`"c\:"\` x 16384 \(32 KB, 190\-byte archive\) \| \*\*420 ms\*\* \| 2 ms \| \| \`"c\:"\` x 32768 \(64 KB, 223\-byte a

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/isaacs/node-tar/security/advisories/GHSA-fv35-hr65-fh5c>)
- [NVD CVE\-2026\-161993](<https://nvd.nist.gov/vuln/detail/CVE-2026-161993>)
- [GitHub Advisory GHSA\-fv35\-hr65\-fh5c](<https://github.com/advisories/GHSA-fv35-hr65-fh5c>)
- [修正 \(github\.com\)](<https://github.com/isaacs/node-tar/commit/8a0ce7a7a90bcc65bb7fdadc0fafbf526793f091>)
- [github\.com](<https://github.com/isaacs/node-tar/releases/tag/v8.0.0>)
