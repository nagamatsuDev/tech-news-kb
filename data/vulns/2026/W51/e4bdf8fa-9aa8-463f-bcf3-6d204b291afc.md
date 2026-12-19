---
{
  "uuid": "e4bdf8fa-9aa8-463f-bcf3-6d204b291afc",
  "ids": [
    "CVE-2026-134911"
  ],
  "title": "DPS Telecom NetGuardian 832A G5 associates web administrative authorization with the apparent source network address rather than a unique...",
  "summary": "DPS Telecom NetGuardian 832A G5 associates web administrative authorization with the apparent source network address rather than a unique authenticated session. Another client whose requests appear to originate from an authorized address, such as through a shared network address or proxy, could obtain administrative access.",
  "titleJa": "DPS Telecom NetGuardian 832A G5は、ウェブ管理上の承認を、唯一のソースネットワークアドレスではなく、見かけのソースネットワークアドレスに関連付けます。",
  "summaryJa": "DPS Telecom NetGuardian 832A G5は、Web管理承認を、固有の認証セッションではなく、外部ソースネットワークアドレスと関連付けます。要求は、共有ネットワークアドレスまたはプロキシを介してなど、承認されたアドレスから発生するように見える別のクライアントは、管理アクセスを得ることができます。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134911",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-134911"
    },
    {
      "kind": "reference",
      "url": "https://github.com/cisagov/CSAF/blob/develop/csaf_files/OT/white/2026/icsa-26-351-02.json",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-02",
      "host": "www.cisa.gov",
      "label": "www.cisa.gov"
    }
  ],
  "publishedAt": "2026-12-18T01:17:46.360Z",
  "updatedAt": "2026-12-18T18:41:46.040Z",
  "firstSeenAt": "2026-12-18T01:55:48.051Z",
  "week": "2026-W51"
}
---

# DPS Telecom NetGuardian 832A G5は、ウェブ管理上の承認を、唯一のソースネットワークアドレスではなく、見かけのソースネットワークアドレスに関連付けます。

- **ID**: CVE\-2026\-134911
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-18

## 概要（機械翻訳）

DPS Telecom NetGuardian 832A G5は、Web管理承認を、固有の認証セッションではなく、外部ソースネットワークアドレスと関連付けます。要求は、共有ネットワークアドレスまたはプロキシを介してなど、承認されたアドレスから発生するように見える別のクライアントは、管理アクセスを得ることができます。。

## 原文

DPS Telecom NetGuardian 832A G5 associates web administrative authorization with the apparent source network address rather than a unique authenticated session\. Another client whose requests appear to originate from an authorized address, such as through a shared network address or proxy, could obtain administrative access\.

## リンク

- [NVD CVE\-2026\-134911](<https://nvd.nist.gov/vuln/detail/CVE-2026-134911>)
- [github\.com](<https://github.com/cisagov/CSAF/blob/develop/csaf_files/OT/white/2026/icsa-26-351-02.json>)
- [www\.cisa\.gov](<https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-02>)
