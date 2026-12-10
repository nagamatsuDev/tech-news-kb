---
{
  "uuid": "b83b4af4-9bc0-4a28-b84b-c3b24cffeba9",
  "ids": [
    "CVE-2026-77603"
  ],
  "title": "auto-mcs is a cross-platform Minecraft server manager.",
  "summary": "auto-mcs is a cross-platform Minecraft server manager. Prior to 2.3.9, the scan_modpack Modrinth import flow in source/core/server/foundry.py is vulnerable when a user imports an attacker-supplied .mrpack locally, by URL, or through an authenticated paired Telepath /create/scan_modpack workflow. The root cause is the path and downloads values from modrinth.index.json are trusted when constructing a destination and fetching content. As a result, absolute or traversing paths escape the temporary import directory while cs_download_url fetches attacker-selected download URLs and writes their responses to attacker-selected writable locations, causing arbitrary file creation or overwrite, potential persistence or code execution if the auto-mcs process overwrites a file that is later executed, loaded, or interpreted, and server-side requests to internally reachable services. This issue is fixed in version 2.3.9.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.1,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:N/I:H/A:H",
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
      "url": "https://github.com/macarooni-man/auto-mcs/security/advisories/GHSA-6p5h-cfr6-895m",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77603",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-77603"
    },
    {
      "kind": "patch",
      "url": "https://github.com/macarooni-man/auto-mcs/commit/02686136fbfb924b5d453f48daed627c1383706e",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/macarooni-man/auto-mcs/commit/3e7d3571854ac1159341e35c24cfcbb33d6a10d3",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/macarooni-man/auto-mcs/pull/275",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/macarooni-man/auto-mcs/releases/tag/v2.3.9",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-08T22:19:39.130Z",
  "updatedAt": "2026-12-09T23:17:23.527Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W50"
}
---

# auto\-mcs is a cross\-platform Minecraft server manager\.

- **ID**: CVE\-2026\-77603
- **危険度**: High（重要） (CVSS 7.1)
- **公開**: 2026-12-08

## 原文

auto\-mcs is a cross\-platform Minecraft server manager\. Prior to 2\.3\.9, the scan\_modpack Modrinth import flow in source/core/server/foundry\.py is vulnerable when a user imports an attacker\-supplied \.mrpack locally, by URL, or through an authenticated paired Telepath /create/scan\_modpack workflow\. The root cause is the path and downloads values from modrinth\.index\.json are trusted when constructing a destination and fetching content\. As a result, absolute or traversing paths escape the temporary import directory while cs\_download\_url fetches attacker\-selected download URLs and writes their responses to attacker\-selected writable locations, causing arbitrary file creation or overwrite, potential persistence or code execution if the auto\-mcs process overwrites a file that is later executed, loaded, or interpreted, and server\-side requests to internally reachable services\. This issue is fixed in version 2\.3\.9\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/macarooni-man/auto-mcs/security/advisories/GHSA-6p5h-cfr6-895m>)
- [NVD CVE\-2026\-77603](<https://nvd.nist.gov/vuln/detail/CVE-2026-77603>)
- [修正 \(github\.com\)](<https://github.com/macarooni-man/auto-mcs/commit/02686136fbfb924b5d453f48daed627c1383706e>)
- [修正 \(github\.com\)](<https://github.com/macarooni-man/auto-mcs/commit/3e7d3571854ac1159341e35c24cfcbb33d6a10d3>)
- [修正 \(github\.com\)](<https://github.com/macarooni-man/auto-mcs/pull/275>)
- [github\.com](<https://github.com/macarooni-man/auto-mcs/releases/tag/v2.3.9>)
