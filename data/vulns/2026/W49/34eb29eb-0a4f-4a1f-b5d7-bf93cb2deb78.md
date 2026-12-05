---
{
  "uuid": "34eb29eb-0a4f-4a1f-b5d7-bf93cb2deb78",
  "ids": [
    "CVE-2026-141594"
  ],
  "title": "kafe2 through 2.11.0 contains an unsafe deserialization vulnerability in YamlReaderMixin that allows attackers to execute Python code by ...",
  "summary": "kafe2 through 2.11.0 contains an unsafe deserialization vulnerability in YamlReaderMixin that allows attackers to execute Python code by supplying crafted YAML fit or data files. Attackers can embed python/object/apply tags parsed by yaml.load() via kafe2go or from_file() to run code with the victim's privileges.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141594",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-141594"
    },
    {
      "kind": "patch",
      "url": "https://github.com/PhiLFitters/kafe2/commit/3f63e79407dac85c562cf8d1b5a3a6ff8c5be053",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/PhiLFitters/kafe2/blob/v2.11.0/kafe2/fit/representation/_yaml_base.py#L41",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/PhiLFitters/kafe2/issues/264",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/kafe2-through-2.11.0-code-execution-via-unsafe-yaml-loading",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-02T02:17:42.490Z",
  "updatedAt": "2026-12-04T16:38:28.523Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# kafe2 through 2\.11\.0 contains an unsafe deserialization vulnerability in YamlReaderMixin that allows attackers to execute Python code by \.\.\.

- **ID**: CVE\-2026\-141594
- **危険度**: High（重要） (CVSS 7.8)
- **言語**: Python
- **公開**: 2026-12-02

## 原文

kafe2 through 2\.11\.0 contains an unsafe deserialization vulnerability in YamlReaderMixin that allows attackers to execute Python code by supplying crafted YAML fit or data files\. Attackers can embed python/object/apply tags parsed by yaml\.load\(\) via kafe2go or from\_file\(\) to run code with the victim's privileges\.

## リンク

- [NVD CVE\-2026\-141594](<https://nvd.nist.gov/vuln/detail/CVE-2026-141594>)
- [修正 \(github\.com\)](<https://github.com/PhiLFitters/kafe2/commit/3f63e79407dac85c562cf8d1b5a3a6ff8c5be053>)
- [github\.com](<https://github.com/PhiLFitters/kafe2/blob/v2.11.0/kafe2/fit/representation/_yaml_base.py#L41>)
- [github\.com](<https://github.com/PhiLFitters/kafe2/issues/264>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/kafe2-through-2.11.0-code-execution-via-unsafe-yaml-loading>)
