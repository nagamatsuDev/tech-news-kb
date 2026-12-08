---
{
  "uuid": "fb84ff7b-a018-43c6-a5ea-e9dacce29e81",
  "ids": [
    "CVE-2026-146601"
  ],
  "title": "isomorphic-git before 1.45.1 contains an arbitrary file deletion vulnerability in applyTreeChanges that allows attackers to remove files ...",
  "summary": "isomorphic-git before 1.45.1 contains an arbitrary file deletion vulnerability in applyTreeChanges that allows attackers to remove files outside the repository by abusing symlinked directories. Attackers controlling repository content can trigger git.cherryPick() or stash apply, whose unchecked fs.rm and fs.rmdir calls follow symlinks to delete files writable by the process.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:N/I:H/A:H",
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
      "url": "https://github.com/isomorphic-git/isomorphic-git/security/advisories/GHSA-24qm-mqvr-qg85",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-146601",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-146601"
    },
    {
      "kind": "patch",
      "url": "https://github.com/isomorphic-git/isomorphic-git/commit/919aa3ad4e5e68cdcf4b65639d39c28bbc9142fc",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/isomorphic-git/isomorphic-git/pull/2540",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/isomorphic-git/isomorphic-git/blob/v1.45.0/src/utils/walkerToTreeEntryMap.js",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/isomorphic-git/isomorphic-git/releases/tag/v1.45.1",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/isomorphic-git-before-1.45.1-arbitrary-file-deletion-via-symlinked-directory-in-cherrypick",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-07T15:22:48.937Z",
  "updatedAt": "2026-12-07T18:18:02.020Z",
  "firstSeenAt": "2026-12-08T08:00:10.144Z",
  "week": "2026-W50"
}
---

# isomorphic\-git before 1\.45\.1 contains an arbitrary file deletion vulnerability in applyTreeChanges that allows attackers to remove files \.\.\.

- **ID**: CVE\-2026\-146601
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-07

## 原文

isomorphic\-git before 1\.45\.1 contains an arbitrary file deletion vulnerability in applyTreeChanges that allows attackers to remove files outside the repository by abusing symlinked directories\. Attackers controlling repository content can trigger git\.cherryPick\(\) or stash apply, whose unchecked fs\.rm and fs\.rmdir calls follow symlinks to delete files writable by the process\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/isomorphic-git/isomorphic-git/security/advisories/GHSA-24qm-mqvr-qg85>)
- [NVD CVE\-2026\-146601](<https://nvd.nist.gov/vuln/detail/CVE-2026-146601>)
- [修正 \(github\.com\)](<https://github.com/isomorphic-git/isomorphic-git/commit/919aa3ad4e5e68cdcf4b65639d39c28bbc9142fc>)
- [修正 \(github\.com\)](<https://github.com/isomorphic-git/isomorphic-git/pull/2540>)
- [github\.com](<https://github.com/isomorphic-git/isomorphic-git/blob/v1.45.0/src/utils/walkerToTreeEntryMap.js>)
- [github\.com](<https://github.com/isomorphic-git/isomorphic-git/releases/tag/v1.45.1>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/isomorphic-git-before-1.45.1-arbitrary-file-deletion-via-symlinked-directory-in-cherrypick>)
