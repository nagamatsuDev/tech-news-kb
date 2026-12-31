---
{
  "uuid": "cbf4e8ef-e368-4063-85e9-0cdbedfb2c1e",
  "ids": [
    "CVE-2026-162806"
  ],
  "title": "BaaRai ARTEX from 0.7.0 before 0.7.2 contains a symlink-based sandbox escape in ask_operator that allows compromised task workers to read...",
  "summary": "BaaRai ARTEX from 0.7.0 before 0.7.2 contains a symlink-based sandbox escape in ask_operator that allows compromised task workers to read root-owned panel files. Attackers using indirect prompt injection can symlink the run directory to / and invoke ask_operator to copy /proc/1/environ or jwt.key into uploads, enabling admin JWT forgery and runner control.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.4,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:N/A:N",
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
      "url": "https://github.com/BaaRai/ARTEX/security/advisories/GHSA-378j-3gmc-33xr",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162806",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162806"
    },
    {
      "kind": "patch",
      "url": "https://github.com/BaaRai/ARTEX/commit/aeb094d5ef04cff5762539b5ff516728fd12f70e",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/BaaRai/ARTEX/releases/tag/v0.7.2",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/baarai-artex-from-0.7.0-before-0.7.2-sandbox-escape-via-ask-operator-symlink-file-read",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-31T01:18:18.437Z",
  "updatedAt": "2026-12-31T01:18:18.593Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# BaaRai ARTEX from 0\.7\.0 before 0\.7\.2 contains a symlink\-based sandbox escape in ask\_operator that allows compromised task workers to read\.\.\.

- **ID**: CVE\-2026\-162806
- **危険度**: High（重要） (CVSS 7.4)
- **公開**: 2026-12-31

## 原文

BaaRai ARTEX from 0\.7\.0 before 0\.7\.2 contains a symlink\-based sandbox escape in ask\_operator that allows compromised task workers to read root\-owned panel files\. Attackers using indirect prompt injection can symlink the run directory to / and invoke ask\_operator to copy /proc/1/environ or jwt\.key into uploads, enabling admin JWT forgery and runner control\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/BaaRai/ARTEX/security/advisories/GHSA-378j-3gmc-33xr>)
- [NVD CVE\-2026\-162806](<https://nvd.nist.gov/vuln/detail/CVE-2026-162806>)
- [修正 \(github\.com\)](<https://github.com/BaaRai/ARTEX/commit/aeb094d5ef04cff5762539b5ff516728fd12f70e>)
- [github\.com](<https://github.com/BaaRai/ARTEX/releases/tag/v0.7.2>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/baarai-artex-from-0.7.0-before-0.7.2-sandbox-escape-via-ask-operator-symlink-file-read>)
