---
{
  "uuid": "ec03f7b8-3eb9-4adf-ba02-7cadc7fa101d",
  "ids": [
    "CVE-2026-140247",
    "GHSA-gvrf-jx37-rjv5"
  ],
  "title": "node-tar: Symlink linkpath escape check is lexical: '..' after an in-archive symlink creates symlinks outside the extraction directory",
  "summary": "## Summary With default options, `tar.x()` / `Unpack` / `UnpackSync` can be made to create `SymbolicLink` entries whose targets resolve outside the extraction directory, although the README states that \"`Link` and `SymbolicLink` entries are not allowed to target locations outside of the extraction folder\". The trick is a `..` segment that follows a symlink created earlier by the same archive: l1 SymbolicLink -> . esc SymbolicLink -> l1/../outside.txt (lexically \"outside.txt\", actually <cwd>/../outside.txt) escdir SymbolicLink -> l1/.. (lexically \".\", actually the parent of cwd) or, to go furth",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.2,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:L/VI:H/VA:L/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "npm",
      "name": "tar",
      "vulnerableRange": "< 8.0.0",
      "fixedVersion": "8.0.0"
    }
  ],
  "sources": [
    "nvd",
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/isaacs/node-tar/security/advisories/GHSA-gvrf-jx37-rjv5",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140247",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-140247"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-gvrf-jx37-rjv5",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-gvrf-jx37-rjv5"
    },
    {
      "kind": "patch",
      "url": "https://github.com/isaacs/node-tar/commit/23b368128b6cf7d4c26f2e302c0e4a82f70a6e3d",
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
  "publishedAt": "2026-12-01T18:17:29.093Z",
  "updatedAt": "2026-12-02T01:02:00Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# node\-tar\: Symlink linkpath escape check is lexical\: '\.\.' after an in\-archive symlink creates symlinks outside the extraction directory

- **ID**: CVE\-2026\-140247 / GHSA\-gvrf\-jx37\-rjv5
- **危険度**: High（重要） (CVSS 7.2)
- **言語**: JavaScript/TypeScript
- **パッケージ**: npm/tar &lt; 8\.0\.0 → 8\.0\.0
- **公開**: 2026-12-01

## 原文

\#\# Summary With default options, \`tar\.x\(\)\` / \`Unpack\` / \`UnpackSync\` can be made to create \`SymbolicLink\` entries whose targets resolve outside the extraction directory, although the README states that "\`Link\` and \`SymbolicLink\` entries are not allowed to target locations outside of the extraction folder"\. The trick is a \`\.\.\` segment that follows a symlink created earlier by the same archive\: l1 SymbolicLink \-&gt; \. esc SymbolicLink \-&gt; l1/\.\./outside\.txt \(lexically "outside\.txt", actually &lt;cwd&gt;/\.\./outside\.txt\) escdir SymbolicLink \-&gt; l1/\.\. \(lexically "\.", actually the parent of cwd\) or, to go furth

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/isaacs/node-tar/security/advisories/GHSA-gvrf-jx37-rjv5>)
- [NVD CVE\-2026\-140247](<https://nvd.nist.gov/vuln/detail/CVE-2026-140247>)
- [GitHub Advisory GHSA\-gvrf\-jx37\-rjv5](<https://github.com/advisories/GHSA-gvrf-jx37-rjv5>)
- [修正 \(github\.com\)](<https://github.com/isaacs/node-tar/commit/23b368128b6cf7d4c26f2e302c0e4a82f70a6e3d>)
- [github\.com](<https://github.com/isaacs/node-tar/releases/tag/v8.0.0>)
