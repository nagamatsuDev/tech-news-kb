---
{
  "uuid": "edbfb75d-c818-423f-87fe-c6ce36fef9e3",
  "ids": [
    "CVE-2026-162591"
  ],
  "title": "python-textile (textile) before version 4.0.7 contains a regular expression denial of service vulnerability in the noteRef() function whe...",
  "summary": "python-textile (textile) before version 4.0.7 contains a regular expression denial of service vulnerability in the noteRef() function where an unbounded language attribute pattern causes catastrophic backtracking when processing unclosed bracket characters. An unauthenticated attacker can submit a small Textile markup input consisting only of repeated '[' characters through the default textile.textile() parsing pipeline to consume CPU resources for seconds to minutes per request, exhausting worker processes and denying service to other application users.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/textile/python-textile/security/advisories/GHSA-jv4p-jwv8-hc7c",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162591",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162591"
    },
    {
      "kind": "patch",
      "url": "https://github.com/textile/python-textile/commit/f1602335bddf870f04c08ce5c5d15eeef04320cd",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/textile/python-textile/releases/tag/4.0.7",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://pypi.org/project/textile/",
      "host": "pypi.org",
      "label": "pypi.org"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/python-textile-before-4.0.7-redos-via-noteref-bracket-parsing",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-30T16:19:27.283Z",
  "updatedAt": "2026-12-30T16:19:27.283Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# python\-textile \(textile\) before version 4\.0\.7 contains a regular expression denial of service vulnerability in the noteRef\(\) function whe\.\.\.

- **ID**: CVE\-2026\-162591
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: Python
- **公開**: 2026-12-30

## 原文

python\-textile \(textile\) before version 4\.0\.7 contains a regular expression denial of service vulnerability in the noteRef\(\) function where an unbounded language attribute pattern causes catastrophic backtracking when processing unclosed bracket characters\. An unauthenticated attacker can submit a small Textile markup input consisting only of repeated '\[' characters through the default textile\.textile\(\) parsing pipeline to consume CPU resources for seconds to minutes per request, exhausting worker processes and denying service to other application users\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/textile/python-textile/security/advisories/GHSA-jv4p-jwv8-hc7c>)
- [NVD CVE\-2026\-162591](<https://nvd.nist.gov/vuln/detail/CVE-2026-162591>)
- [修正 \(github\.com\)](<https://github.com/textile/python-textile/commit/f1602335bddf870f04c08ce5c5d15eeef04320cd>)
- [github\.com](<https://github.com/textile/python-textile/releases/tag/4.0.7>)
- [pypi\.org](<https://pypi.org/project/textile/>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/python-textile-before-4.0.7-redos-via-noteref-bracket-parsing>)
