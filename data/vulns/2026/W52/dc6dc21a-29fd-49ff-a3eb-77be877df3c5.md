---
{
  "uuid": "dc6dc21a-29fd-49ff-a3eb-77be877df3c5",
  "ids": [
    "CVE-2026-156937"
  ],
  "title": "cmaqsatproc before 0.5.3 contains an eval injection vulnerability in griddesc() in cmaq.py that allows attackers to execute Python code b...",
  "summary": "cmaqsatproc before 0.5.3 contains an eval injection vulnerability in griddesc() in cmaq.py that allows attackers to execute Python code by supplying crafted GRIDDESC files. Attackers can embed Python expressions in grid name or projection name lines, which open_griddesc() passes to eval(), running code as the user while the grid still loads normally.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.8,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-156937",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-156937"
    },
    {
      "kind": "patch",
      "url": "https://github.com/barronh/cmaqsatproc/commit/0b3a846905383f7ce23bac790d6a35d662602a3a",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/barronh/cmaqsatproc/blob/49992ff0680464dff3f58e3059cf80900a3e2e9d/cmaqsatproc/cmaq.py#L91-L116",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/barronh/cmaqsatproc/issues/15",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/cmaqsatproc-before-0.5.3-code-execution-via-eval-in-open-griddesc",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-21T23:19:05.767Z",
  "updatedAt": "2026-12-21T23:19:05.767Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# cmaqsatproc before 0\.5\.3 contains an eval injection vulnerability in griddesc\(\) in cmaq\.py that allows attackers to execute Python code b\.\.\.

- **ID**: CVE\-2026\-156937
- **危険度**: High（重要） (CVSS 7.8)
- **言語**: Python
- **公開**: 2026-12-21

## 原文

cmaqsatproc before 0\.5\.3 contains an eval injection vulnerability in griddesc\(\) in cmaq\.py that allows attackers to execute Python code by supplying crafted GRIDDESC files\. Attackers can embed Python expressions in grid name or projection name lines, which open\_griddesc\(\) passes to eval\(\), running code as the user while the grid still loads normally\.

## リンク

- [NVD CVE\-2026\-156937](<https://nvd.nist.gov/vuln/detail/CVE-2026-156937>)
- [修正 \(github\.com\)](<https://github.com/barronh/cmaqsatproc/commit/0b3a846905383f7ce23bac790d6a35d662602a3a>)
- [github\.com](<https://github.com/barronh/cmaqsatproc/blob/49992ff0680464dff3f58e3059cf80900a3e2e9d/cmaqsatproc/cmaq.py#L91-L116>)
- [github\.com](<https://github.com/barronh/cmaqsatproc/issues/15>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/cmaqsatproc-before-0.5.3-code-execution-via-eval-in-open-griddesc>)
