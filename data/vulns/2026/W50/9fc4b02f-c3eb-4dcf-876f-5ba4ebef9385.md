---
{
  "uuid": "9fc4b02f-c3eb-4dcf-876f-5ba4ebef9385",
  "ids": [
    "CVE-2026-126929"
  ],
  "title": "Dynon SkyView runs a network file service that is enabled by default and performs no authentication, which could allow an unauthenticated...",
  "summary": "Dynon SkyView runs a network file service that is enabled by default and performs no authentication, which could allow an unauthenticated attacker on the network to read and write files, execute arbitrary code as root, restart the unit, and manipulate flight data shown on the primary flight display, which could present a physical safety risk.",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:A/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-126929",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-126929"
    },
    {
      "kind": "reference",
      "url": "https://github.com/cisagov/CSAF/blob/develop/csaf_files/OT/white/2026/icsa-26-344-03.json",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-03",
      "host": "www.cisa.gov",
      "label": "www.cisa.gov"
    }
  ],
  "publishedAt": "2026-12-11T18:22:10.630Z",
  "updatedAt": "2026-12-18T18:41:46.040Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50",
  "titleJa": "Dynon SkyViewはデフォルトで有効になっているネットワークファイルサービスを実行し、認証を実行しない。",
  "summaryJa": "Dynon SkyViewは、デフォルトで有効になり、認証を実行しないネットワークファイルサービスを実行しており、ネットワーク上の認証されていない攻撃者がファイルを読み書きし、ルートとしてJ********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************"
}
---

# Dynon SkyViewはデフォルトで有効になっているネットワークファイルサービスを実行し、認証を実行しない。

- **ID**: CVE\-2026\-126929
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-11

## 概要（機械翻訳）

Dynon SkyViewは、デフォルトで有効になり、認証を実行しないネットワークファイルサービスを実行しており、ネットワーク上の認証されていない攻撃者がファイルを読み書きし、ルートとしてJ\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*

## 原文

Dynon SkyView runs a network file service that is enabled by default and performs no authentication, which could allow an unauthenticated attacker on the network to read and write files, execute arbitrary code as root, restart the unit, and manipulate flight data shown on the primary flight display, which could present a physical safety risk\.

## リンク

- [NVD CVE\-2026\-126929](<https://nvd.nist.gov/vuln/detail/CVE-2026-126929>)
- [github\.com](<https://github.com/cisagov/CSAF/blob/develop/csaf_files/OT/white/2026/icsa-26-344-03.json>)
- [www\.cisa\.gov](<https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-03>)
