---
{
  "uuid": "0f33c54f-49c7-4c4d-966a-ceeba5cffda4",
  "ids": [
    "CVE-2026-141598",
    "GHSA-5fhc-4v76-7q52"
  ],
  "title": "Wildcard Match: Polynomial-time ReDoS when matching untrusted paths against patterns with several `**` (`GLOBSTAR`)",
  "summary": "### Summary When the `GLOBSTAR` flag is enabled, matching a long path against a pattern that has three or more `**` separated by other text, such as `**/src/**/test/**/*.py`, takes time that grows as a high power of the path length. A path of a few kilobytes can keep one CPU core busy for seconds to minutes. An application that matches untrusted paths against such a pattern can be made to stall, which is a denial of service. This is a remaining case of [GHSA-53pm-wgxf-c6qf](https://github.com/facelessuser/wcmatch/security/advisories/GHSA-53pm-wgxf-c6qf), which fixed the same kind of backtracki",
  "translation": "none",
  "severity": "medium",
  "cvssScore": 5.9,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:H",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "PyPI",
      "name": "wcmatch",
      "vulnerableRange": "<= 12.0.4",
      "fixedVersion": "13.0.0"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/facelessuser/wcmatch/security/advisories/GHSA-5fhc-4v76-7q52",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141598",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-141598"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-5fhc-4v76-7q52",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-5fhc-4v76-7q52"
    },
    {
      "kind": "patch",
      "url": "https://github.com/facelessuser/wcmatch/commit/fffd25336b52b19fa75dcea21f4b8c179c735e0e",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/facelessuser/wcmatch/blob/12.0.4/wcmatch/_wcparse.py#L245-L247",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/facelessuser/wcmatch/releases/tag/13.0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/wcmatch-before-13.0-redos-via-multiple-globstar-segments-in-handle-star",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-22T18:42:19Z",
  "updatedAt": "2026-12-22T18:42:42Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# Wildcard Match\: Polynomial\-time ReDoS when matching untrusted paths against patterns with several \`\*\*\` \(\`GLOBSTAR\`\)

- **ID**: CVE\-2026\-141598 / GHSA\-5fhc\-4v76\-7q52
- **危険度**: Medium（警告） (CVSS 5.9)
- **言語**: Python
- **パッケージ**: PyPI/wcmatch &lt;\= 12\.0\.4 → 13\.0\.0
- **公開**: 2026-12-22

## 原文

\#\#\# Summary When the \`GLOBSTAR\` flag is enabled, matching a long path against a pattern that has three or more \`\*\*\` separated by other text, such as \`\*\*/src/\*\*/test/\*\*/\*\.py\`, takes time that grows as a high power of the path length\. A path of a few kilobytes can keep one CPU core busy for seconds to minutes\. An application that matches untrusted paths against such a pattern can be made to stall, which is a denial of service\. This is a remaining case of \[GHSA\-53pm\-wgxf\-c6qf\]\(https\://github\.com/facelessuser/wcmatch/security/advisories/GHSA\-53pm\-wgxf\-c6qf\), which fixed the same kind of backtracki

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/facelessuser/wcmatch/security/advisories/GHSA-5fhc-4v76-7q52>)
- [NVD CVE\-2026\-141598](<https://nvd.nist.gov/vuln/detail/CVE-2026-141598>)
- [GitHub Advisory GHSA\-5fhc\-4v76\-7q52](<https://github.com/advisories/GHSA-5fhc-4v76-7q52>)
- [修正 \(github\.com\)](<https://github.com/facelessuser/wcmatch/commit/fffd25336b52b19fa75dcea21f4b8c179c735e0e>)
- [github\.com](<https://github.com/facelessuser/wcmatch/blob/12.0.4/wcmatch/_wcparse.py#L245-L247>)
- [github\.com](<https://github.com/facelessuser/wcmatch/releases/tag/13.0>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/wcmatch-before-13.0-redos-via-multiple-globstar-segments-in-handle-star>)
