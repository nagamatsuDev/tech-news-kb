---
{
  "uuid": "77dadf4a-aafd-4bf0-ac2f-c59761f9bb43",
  "ids": [
    "CVE-2025-71504"
  ],
  "title": "Qicosmos iguana before 1.2.0 contains a buffer under-read vulnerability in yaml_skip_till() in iguana/yaml_util.hpp that reads *(it - 2) ...",
  "summary": "Qicosmos iguana before 1.2.0 contains a buffer under-read vulnerability in yaml_skip_till() in iguana/yaml_util.hpp that reads *(it - 2) without bounds checking. Attackers can supply a YAML document with ':' at the first key position to iguana::from_yaml() to trigger a heap read before the buffer, crashing the application.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-71504",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2025-71504"
    },
    {
      "kind": "patch",
      "url": "https://github.com/qicosmos/iguana/commit/4d0fe86add0783b9edaaaa5b645d5d35ad8bf949",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/qicosmos/iguana/blob/1.1.0/iguana/yaml_reader.hpp#L549-L554",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/qicosmos/iguana/blob/1.1.0/iguana/yaml_util.hpp#L50-L86",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/qicosmos/iguana/issues/370",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/qicosmos/iguana/releases/tag/1.2.0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/qicosmos-iguana-before-1.2.0-buffer-under-read-via-yaml-skip-till",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-22T12:19:17.767Z",
  "updatedAt": "2026-12-22T20:19:11.280Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# Qicosmos iguana before 1\.2\.0 contains a buffer under\-read vulnerability in yaml\_skip\_till\(\) in iguana/yaml\_util\.hpp that reads \*\(it \- 2\) \.\.\.

- **ID**: CVE\-2025\-71504
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-22

## 原文

Qicosmos iguana before 1\.2\.0 contains a buffer under\-read vulnerability in yaml\_skip\_till\(\) in iguana/yaml\_util\.hpp that reads \*\(it \- 2\) without bounds checking\. Attackers can supply a YAML document with '\:' at the first key position to iguana\:\:from\_yaml\(\) to trigger a heap read before the buffer, crashing the application\.

## リンク

- [NVD CVE\-2025\-71504](<https://nvd.nist.gov/vuln/detail/CVE-2025-71504>)
- [修正 \(github\.com\)](<https://github.com/qicosmos/iguana/commit/4d0fe86add0783b9edaaaa5b645d5d35ad8bf949>)
- [github\.com](<https://github.com/qicosmos/iguana/blob/1.1.0/iguana/yaml_reader.hpp#L549-L554>)
- [github\.com](<https://github.com/qicosmos/iguana/blob/1.1.0/iguana/yaml_util.hpp#L50-L86>)
- [github\.com](<https://github.com/qicosmos/iguana/issues/370>)
- [github\.com](<https://github.com/qicosmos/iguana/releases/tag/1.2.0>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/qicosmos-iguana-before-1.2.0-buffer-under-read-via-yaml-skip-till>)
