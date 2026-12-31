---
{
  "uuid": "b71a583e-cbae-42ac-8b97-8dbb9eb627ea",
  "ids": [
    "CVE-2026-162629"
  ],
  "title": "eProsima Fast DDS is a C++ implementation of the DDS (Data Distribution Service) standard of the OMG (Object Management Group).",
  "summary": "eProsima Fast DDS is a C++ implementation of the DDS (Data Distribution Service) standard of the OMG (Object Management Group). Prior to 2.6.13, 2.14.8, 3.2.6, and 3.6.3, a remote sender can deliver RTPS DATA to a StatelessReader using EXCLUSIVE_OWNERSHIP_QOS with an unmatched writer GUID that is absent from matched_writers_. StatelessReader::change_received continues into the exclusive-ownership path and asserts that the writer iterator is valid, causing the participant to abort. This issue is fixed in versions 2.6.13, 2.14.8, 3.2.6, and 3.6.3.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.7,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://github.com/eProsima/Fast-DDS/security/advisories/GHSA-g355-8h7f-6w8v",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162629",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162629"
    },
    {
      "kind": "patch",
      "url": "https://github.com/eProsima/Fast-DDS/commit/834b0718e7e28825d98f9b5ed45fc76941cd14bd",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/eProsima/Fast-DDS/commit/e97807f7624718fa90871514cc290eba568c9dea",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/eProsima/Fast-DDS/commit/f3de33ff281dbb3c733353928c0eefaac33dd91a",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/eProsima/Fast-DDS/releases/tag/v2.14.8",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/eProsima/Fast-DDS/releases/tag/v2.6.13",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/eProsima/Fast-DDS/releases/tag/v3.2.6",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/eProsima/Fast-DDS/releases/tag/v3.6.3",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-30T18:19:39.317Z",
  "updatedAt": "2026-12-30T18:19:39.317Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# eProsima Fast DDS is a C\+\+ implementation of the DDS \(Data Distribution Service\) standard of the OMG \(Object Management Group\)\.

- **ID**: CVE\-2026\-162629
- **危険度**: High（重要） (CVSS 8.7)
- **公開**: 2026-12-30

## 原文

eProsima Fast DDS is a C\+\+ implementation of the DDS \(Data Distribution Service\) standard of the OMG \(Object Management Group\)\. Prior to 2\.6\.13, 2\.14\.8, 3\.2\.6, and 3\.6\.3, a remote sender can deliver RTPS DATA to a StatelessReader using EXCLUSIVE\_OWNERSHIP\_QOS with an unmatched writer GUID that is absent from matched\_writers\_\. StatelessReader\:\:change\_received continues into the exclusive\-ownership path and asserts that the writer iterator is valid, causing the participant to abort\. This issue is fixed in versions 2\.6\.13, 2\.14\.8, 3\.2\.6, and 3\.6\.3\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/eProsima/Fast-DDS/security/advisories/GHSA-g355-8h7f-6w8v>)
- [NVD CVE\-2026\-162629](<https://nvd.nist.gov/vuln/detail/CVE-2026-162629>)
- [修正 \(github\.com\)](<https://github.com/eProsima/Fast-DDS/commit/834b0718e7e28825d98f9b5ed45fc76941cd14bd>)
- [修正 \(github\.com\)](<https://github.com/eProsima/Fast-DDS/commit/e97807f7624718fa90871514cc290eba568c9dea>)
- [修正 \(github\.com\)](<https://github.com/eProsima/Fast-DDS/commit/f3de33ff281dbb3c733353928c0eefaac33dd91a>)
- [github\.com](<https://github.com/eProsima/Fast-DDS/releases/tag/v2.14.8>)
- [github\.com](<https://github.com/eProsima/Fast-DDS/releases/tag/v2.6.13>)
- [github\.com](<https://github.com/eProsima/Fast-DDS/releases/tag/v3.2.6>)
- [github\.com](<https://github.com/eProsima/Fast-DDS/releases/tag/v3.6.3>)
