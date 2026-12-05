---
{
  "uuid": "4acccc65-d64e-46b8-aa1f-9cdfdf9e8887",
  "ids": [
    "CVE-2026-144403",
    "GHSA-6w8w-m5rc-xhvp"
  ],
  "title": "filelock: Mixed strict and soft locks can overlap after foreign sentinel removal",
  "summary": "## Impact On POSIX, a `StrictSoftFileLock` holder and a soft-lock client using the same path could both enter their critical sections if another account owned the sentinel in a shared sticky directory. This compromises mutual exclusion during a mixed-client migration. The report established overlapping holds. ## Affected versions and mitigation Confirmed affected: `= 4.2.12`. Upgrade to `4.3.0`. Strict acquisition now refuses a sentinel owned by an untrusted account. Use a directory writable only by the participating account, or use strict clients consistently. Where a shared sticky directory",
  "translation": "none",
  "severity": "low",
  "cvssScore": 2.5,
  "cvssVector": "CVSS:3.1/AV:L/AC:H/PR:L/UI:N/S:U/C:N/I:L/A:N",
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
      "url": "https://github.com/tox-dev/filelock/security/advisories/GHSA-6w8w-m5rc-xhvp",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144403",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-144403"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-6w8w-m5rc-xhvp",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-6w8w-m5rc-xhvp"
    },
    {
      "kind": "patch",
      "url": "https://github.com/tox-dev/filelock/pull/992",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/tox-dev/filelock/commit/7daf40d54221471123a76a66714120facd26bcb1",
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
  "publishedAt": "2026-12-04T22:20:00Z",
  "updatedAt": "2026-12-04T22:20:04Z",
  "firstSeenAt": "2026-12-05T04:03:33.177Z",
  "week": "2026-W49"
}
---

# filelock\: Mixed strict and soft locks can overlap after foreign sentinel removal

- **ID**: CVE\-2026\-144403 / GHSA\-6w8w\-m5rc\-xhvp
- **危険度**: Low（注意） (CVSS 2.5)
- **言語**: Python
- **パッケージ**: PyPI/filelock &lt; 4\.3\.0 → 4\.3\.0
- **公開**: 2026-12-04

## 原文

\#\# Impact On POSIX, a \`StrictSoftFileLock\` holder and a soft\-lock client using the same path could both enter their critical sections if another account owned the sentinel in a shared sticky directory\. This compromises mutual exclusion during a mixed\-client migration\. The report established overlapping holds\. \#\# Affected versions and mitigation Confirmed affected\: \`\= 4\.2\.12\`\. Upgrade to \`4\.3\.0\`\. Strict acquisition now refuses a sentinel owned by an untrusted account\. Use a directory writable only by the participating account, or use strict clients consistently\. Where a shared sticky directory

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/tox-dev/filelock/security/advisories/GHSA-6w8w-m5rc-xhvp>)
- [NVD CVE\-2026\-144403](<https://nvd.nist.gov/vuln/detail/CVE-2026-144403>)
- [GitHub Advisory GHSA\-6w8w\-m5rc\-xhvp](<https://github.com/advisories/GHSA-6w8w-m5rc-xhvp>)
- [修正 \(github\.com\)](<https://github.com/tox-dev/filelock/pull/992>)
- [修正 \(github\.com\)](<https://github.com/tox-dev/filelock/commit/7daf40d54221471123a76a66714120facd26bcb1>)
- [github\.com](<https://github.com/tox-dev/filelock/releases/tag/4.3.0>)
