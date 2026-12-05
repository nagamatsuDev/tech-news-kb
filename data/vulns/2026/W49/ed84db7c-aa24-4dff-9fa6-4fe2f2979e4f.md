---
{
  "uuid": "ed84db7c-aa24-4dff-9fa6-4fe2f2979e4f",
  "ids": [
    "CVE-2026-144333",
    "GHSA-f65c-c2qh-wf3m"
  ],
  "title": "filelock: Planted claims delay bounded StrictSoftFileLock acquires",
  "summary": "## Impact If another local account can write to a `StrictSoftFileLock` claims directory, a crowded directory can delay nonblocking and timed acquisitions and increase the caller's memory use. The effect concerns availability of that shared lock. ## Affected versions and mitigation Confirmed affected: `= 4.2.12`. Upgrade to `4.3.0`. Acquisition now limits how many records it examines. A crowded directory can still cause a timeout or a `SoftFileLockProtocolError`; the `claims` inspection property still enumerates all public claims. Restrict write access to the claims directory and its parent. [F",
  "translation": "none",
  "severity": "low",
  "cvssScore": 3.3,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:N/I:N/A:L",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "PyPI",
      "name": "filelock",
      "vulnerableRange": "< 4.3.0",
      "fixedVersion": "4.3.0"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/tox-dev/filelock/security/advisories/GHSA-f65c-c2qh-wf3m",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144333",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-144333"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-f65c-c2qh-wf3m",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-f65c-c2qh-wf3m"
    },
    {
      "kind": "patch",
      "url": "https://github.com/tox-dev/filelock/pull/1040",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/tox-dev/filelock/commit/158c903aa40ee3adcacd928cbb270223bd6bc8be",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/tox-dev/filelock/releases/tag/4.3.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-04T21:41:17Z",
  "updatedAt": "2026-12-04T21:41:18Z",
  "firstSeenAt": "2026-12-05T04:03:33.177Z",
  "week": "2026-W49"
}
---

# filelock\: Planted claims delay bounded StrictSoftFileLock acquires

- **ID**: CVE\-2026\-144333 / GHSA\-f65c\-c2qh\-wf3m
- **危険度**: Low（注意） (CVSS 3.3)
- **言語**: Python
- **パッケージ**: PyPI/filelock &lt; 4\.3\.0 → 4\.3\.0
- **公開**: 2026-12-04

## 原文

\#\# Impact If another local account can write to a \`StrictSoftFileLock\` claims directory, a crowded directory can delay nonblocking and timed acquisitions and increase the caller's memory use\. The effect concerns availability of that shared lock\. \#\# Affected versions and mitigation Confirmed affected\: \`\= 4\.2\.12\`\. Upgrade to \`4\.3\.0\`\. Acquisition now limits how many records it examines\. A crowded directory can still cause a timeout or a \`SoftFileLockProtocolError\`; the \`claims\` inspection property still enumerates all public claims\. Restrict write access to the claims directory and its parent\. \[F

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/tox-dev/filelock/security/advisories/GHSA-f65c-c2qh-wf3m>)
- [NVD CVE\-2026\-144333](<https://nvd.nist.gov/vuln/detail/CVE-2026-144333>)
- [GitHub Advisory GHSA\-f65c\-c2qh\-wf3m](<https://github.com/advisories/GHSA-f65c-c2qh-wf3m>)
- [修正 \(github\.com\)](<https://github.com/tox-dev/filelock/pull/1040>)
- [修正 \(github\.com\)](<https://github.com/tox-dev/filelock/commit/158c903aa40ee3adcacd928cbb270223bd6bc8be>)
- [github\.com](<https://github.com/tox-dev/filelock/releases/tag/4.3.0>)
