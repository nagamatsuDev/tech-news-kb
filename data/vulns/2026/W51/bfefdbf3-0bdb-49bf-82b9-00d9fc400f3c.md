---
{
  "uuid": "bfefdbf3-0bdb-49bf-82b9-00d9fc400f3c",
  "ids": [
    "CVE-2026-155025"
  ],
  "title": "Sudo 1.9.9 through 1.9.17p2 contains a double free vulnerability in the DSO-based command intercept implementation in src/exec_intercept.c.",
  "summary": "Sudo 1.9.9 through 1.9.17p2 contains a double free vulnerability in the DSO-based command intercept implementation in src/exec_intercept.c. Local users running commands under intercept or log_subcmds policies can skip the InterceptHello exchange to trigger use-after-free and double free, corrupting heap memory and crashing sudo.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7,
  "cvssVector": "CVSS:3.1/AV:L/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-155025",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-155025"
    },
    {
      "kind": "patch",
      "url": "https://github.com/sudo-project/sudo/commit/508b5673d73d3caece10ccc3ab46297e34337763",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/sudo-project/sudo/blob/v1.9.17p2/src/exec_intercept.c#L189-L219",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/sudo-1.9.9-through-1.9-17p2-double-free-via-dso-based-intercept-cleanup",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-17T15:26:17.117Z",
  "updatedAt": "2026-12-17T16:35:40.943Z",
  "firstSeenAt": "2026-12-18T01:55:48.051Z",
  "week": "2026-W51"
}
---

# Sudo 1\.9\.9 through 1\.9\.17p2 contains a double free vulnerability in the DSO\-based command intercept implementation in src/exec\_intercept\.c\.

- **ID**: CVE\-2026\-155025
- **危険度**: High（重要） (CVSS 7.0)
- **公開**: 2026-12-17

## 原文

Sudo 1\.9\.9 through 1\.9\.17p2 contains a double free vulnerability in the DSO\-based command intercept implementation in src/exec\_intercept\.c\. Local users running commands under intercept or log\_subcmds policies can skip the InterceptHello exchange to trigger use\-after\-free and double free, corrupting heap memory and crashing sudo\.

## リンク

- [NVD CVE\-2026\-155025](<https://nvd.nist.gov/vuln/detail/CVE-2026-155025>)
- [修正 \(github\.com\)](<https://github.com/sudo-project/sudo/commit/508b5673d73d3caece10ccc3ab46297e34337763>)
- [github\.com](<https://github.com/sudo-project/sudo/blob/v1.9.17p2/src/exec_intercept.c#L189-L219>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/sudo-1.9.9-through-1.9-17p2-double-free-via-dso-based-intercept-cleanup>)
