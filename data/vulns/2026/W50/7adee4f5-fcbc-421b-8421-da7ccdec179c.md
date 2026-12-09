---
{
  "uuid": "7adee4f5-fcbc-421b-8421-da7ccdec179c",
  "ids": [
    "CVE-2026-49861"
  ],
  "title": "eProsima Fast DDS is a C++ implementation of the DDS (Data Distribution Service) standard of the OMG (Object Management Group).",
  "summary": "eProsima Fast DDS is a C++ implementation of the DDS (Data Distribution Service) standard of the OMG (Object Management Group). Prior to versions 2.6.12, 2.14.7, 3.2.5, and 3.6.3, the DataRepresentationQosPolicy and DataSharingQosPolicy read_content_from_cdr_message() deserializers use attacker-controlled counts without checking that they fit the SEDP parameter length. Their loops continue adding elements after a buffer read fails; the data-sharing domain-count limit max_domains() is disabled in the reported default configuration. An unauthenticated remote peer can send a crafted SEDP reader or writer discovery message that causes excessive CPU and memory consumption, hanging or terminating the participant process. The repository advisory lists versions 2.6.12, 2.14.7, 3.2.5, and 3.6.3 as patched.",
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
      "kind": "vendor",
      "url": "https://github.com/eProsima/Fast-DDS/security/advisories/GHSA-hgf2-h9wc-j4g8",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-49861",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-49861"
    },
    {
      "kind": "patch",
      "url": "https://github.com/eProsima/Fast-DDS/commit/2eb107549d191fcc5acba771105b3c8a7e7c556e",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/eProsima/Fast-DDS/commit/4072ac0bdb6c294ea1ceeee87692a38869694783",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/eProsima/Fast-DDS/commit/aeba2db3640d1f79d9f1f0430b10a475ea4c47cb",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/eProsima/Fast-DDS/releases/tag/v2.14.7",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/eProsima/Fast-DDS/releases/tag/v2.6.12",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/eProsima/Fast-DDS/releases/tag/v3.2.5",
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
  "publishedAt": "2026-12-08T18:24:21.770Z",
  "updatedAt": "2026-12-08T19:18:54.710Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W50"
}
---

# eProsima Fast DDS is a C\+\+ implementation of the DDS \(Data Distribution Service\) standard of the OMG \(Object Management Group\)\.

- **ID**: CVE\-2026\-49861
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-08

## 原文

eProsima Fast DDS is a C\+\+ implementation of the DDS \(Data Distribution Service\) standard of the OMG \(Object Management Group\)\. Prior to versions 2\.6\.12, 2\.14\.7, 3\.2\.5, and 3\.6\.3, the DataRepresentationQosPolicy and DataSharingQosPolicy read\_content\_from\_cdr\_message\(\) deserializers use attacker\-controlled counts without checking that they fit the SEDP parameter length\. Their loops continue adding elements after a buffer read fails; the data\-sharing domain\-count limit max\_domains\(\) is disabled in the reported default configuration\. An unauthenticated remote peer can send a crafted SEDP reader or writer discovery message that causes excessive CPU and memory consumption, hanging or terminating the participant process\. The repository advisory lists versions 2\.6\.12, 2\.14\.7, 3\.2\.5, and 3\.6\.3 as patched\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/eProsima/Fast-DDS/security/advisories/GHSA-hgf2-h9wc-j4g8>)
- [NVD CVE\-2026\-49861](<https://nvd.nist.gov/vuln/detail/CVE-2026-49861>)
- [修正 \(github\.com\)](<https://github.com/eProsima/Fast-DDS/commit/2eb107549d191fcc5acba771105b3c8a7e7c556e>)
- [修正 \(github\.com\)](<https://github.com/eProsima/Fast-DDS/commit/4072ac0bdb6c294ea1ceeee87692a38869694783>)
- [修正 \(github\.com\)](<https://github.com/eProsima/Fast-DDS/commit/aeba2db3640d1f79d9f1f0430b10a475ea4c47cb>)
- [github\.com](<https://github.com/eProsima/Fast-DDS/releases/tag/v2.14.7>)
- [github\.com](<https://github.com/eProsima/Fast-DDS/releases/tag/v2.6.12>)
- [github\.com](<https://github.com/eProsima/Fast-DDS/releases/tag/v3.2.5>)
- [github\.com](<https://github.com/eProsima/Fast-DDS/releases/tag/v3.6.3>)
