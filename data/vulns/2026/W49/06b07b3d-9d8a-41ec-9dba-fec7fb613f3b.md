---
{
  "uuid": "06b07b3d-9d8a-41ec-9dba-fec7fb613f3b",
  "ids": [
    "CVE-2026-142593",
    "GHSA-mhj6-xc86-54m8"
  ],
  "title": "Rack: `Rack::Directory` lists directories outside the root when `..` follows a symbolic link",
  "summary": "## Summary `Rack::Directory#get` decides whether a request path containing `..` stays inside the root by expanding it lexically with `File.expand_path`, but then joins the original, unnormalized path onto the root and passes it to `File.stat` and `Dir.foreach`. The operating system resolves a symbolic link before applying a `..` that follows it, so when a directory under the root is a symlink, a request such as `/system/../` passes the check while the filesystem lists the parent of the link's target, and `/system/../config/` lists a sibling of the target. Both are outside the root. This result",
  "translation": "none",
  "severity": "medium",
  "cvssScore": 5.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N",
  "os": [],
  "languages": [
    "Ruby"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "RubyGems",
      "name": "rack",
      "vulnerableRange": ">= 2.2.0, < 2.2.26",
      "fixedVersion": "2.2.26"
    },
    {
      "ecosystem": "RubyGems",
      "name": "rack",
      "vulnerableRange": ">= 3.0.0, < 3.1.24",
      "fixedVersion": "3.1.24"
    },
    {
      "ecosystem": "RubyGems",
      "name": "rack",
      "vulnerableRange": ">= 3.2.0, < 3.2.9",
      "fixedVersion": "3.2.9"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/rack/rack/security/advisories/GHSA-mhj6-xc86-54m8",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142593",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142593"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-mhj6-xc86-54m8",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-mhj6-xc86-54m8"
    },
    {
      "kind": "patch",
      "url": "https://github.com/rack/rack/commit/42af7a7b10c54021e060e52c91a590a5d5f2a48d",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/rack/rack/commit/c7102e91e4a1ee832b006790de31b3d5b207b89e",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/rack/rack/commit/d73bdad9e2ebec7217ecd3e9bbc079f076b0d120",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/rack/rack/releases/tag/v2.2.26",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/rack/rack/releases/tag/v3.1.24",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/rack/rack/releases/tag/v3.2.9",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-03T23:44:42Z",
  "updatedAt": "2026-12-03T23:44:43Z",
  "firstSeenAt": "2026-12-04T11:25:46.745Z",
  "week": "2026-W49"
}
---

# Rack\: \`Rack\:\:Directory\` lists directories outside the root when \`\.\.\` follows a symbolic link

- **ID**: CVE\-2026\-142593 / GHSA\-mhj6\-xc86\-54m8
- **危険度**: Medium（警告） (CVSS 5.3)
- **言語**: Ruby
- **パッケージ**: RubyGems/rack &gt;\= 2\.2\.0, &lt; 2\.2\.26 → 2\.2\.26, RubyGems/rack &gt;\= 3\.0\.0, &lt; 3\.1\.24 → 3\.1\.24, RubyGems/rack &gt;\= 3\.2\.0, &lt; 3\.2\.9 → 3\.2\.9
- **公開**: 2026-12-03

## 原文

\#\# Summary \`Rack\:\:Directory\#get\` decides whether a request path containing \`\.\.\` stays inside the root by expanding it lexically with \`File\.expand\_path\`, but then joins the original, unnormalized path onto the root and passes it to \`File\.stat\` and \`Dir\.foreach\`\. The operating system resolves a symbolic link before applying a \`\.\.\` that follows it, so when a directory under the root is a symlink, a request such as \`/system/\.\./\` passes the check while the filesystem lists the parent of the link's target, and \`/system/\.\./config/\` lists a sibling of the target\. Both are outside the root\. This result

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/rack/rack/security/advisories/GHSA-mhj6-xc86-54m8>)
- [NVD CVE\-2026\-142593](<https://nvd.nist.gov/vuln/detail/CVE-2026-142593>)
- [GitHub Advisory GHSA\-mhj6\-xc86\-54m8](<https://github.com/advisories/GHSA-mhj6-xc86-54m8>)
- [修正 \(github\.com\)](<https://github.com/rack/rack/commit/42af7a7b10c54021e060e52c91a590a5d5f2a48d>)
- [修正 \(github\.com\)](<https://github.com/rack/rack/commit/c7102e91e4a1ee832b006790de31b3d5b207b89e>)
- [修正 \(github\.com\)](<https://github.com/rack/rack/commit/d73bdad9e2ebec7217ecd3e9bbc079f076b0d120>)
- [github\.com](<https://github.com/rack/rack/releases/tag/v2.2.26>)
- [github\.com](<https://github.com/rack/rack/releases/tag/v3.1.24>)
- [github\.com](<https://github.com/rack/rack/releases/tag/v3.2.9>)
