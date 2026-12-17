---
{
  "uuid": "a0a5d61f-ffaa-4ba8-adcb-b3939b30e644",
  "ids": [
    "CVE-2026-154140"
  ],
  "title": "A security flaw has been discovered in Tenda AC18 15.03.05.05.",
  "summary": "A security flaw has been discovered in Tenda AC18 15.03.05.05. This affects the function formGetPortStatus of the file /bin/httpd. The manipulation of the argument wan.ipv6.en results in stack-based buffer overflow. It is possible to launch the attack remotely. The exploit has been released to the public and may be used for attacks.",
  "titleJa": "セキュリティフラフはTenda AC18 15.03.05.05で発見された。",
  "summaryJa": "セキュリティの欠陥はTenda AC18 15.03.05.05で発見された。。これは、/bin/httpdファイルの関数 formGetPortStatus に影響を与えます。。。kgGument wanlipv6.enの操作は、スタックベースのバッファオーバーフローをもたらす。",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-154140",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-154140"
    },
    {
      "kind": "reference",
      "url": "https://github.com/qwq-nm/CVE/tree/main/CVE19",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-154140",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1129705",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/459391",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/459391/cti",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-12-16T18:19:16.700Z",
  "updatedAt": "2026-12-16T18:19:16.927Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# セキュリティフラフはTenda AC18 15\.03\.05\.05で発見された。

- **ID**: CVE\-2026\-154140
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-16

## 概要（機械翻訳）

セキュリティの欠陥はTenda AC18 15\.03\.05\.05で発見された。。これは、/bin/httpdファイルの関数 formGetPortStatus に影響を与えます。。。kgGument wanlipv6\.enの操作は、スタックベースのバッファオーバーフローをもたらす。

## 原文

A security flaw has been discovered in Tenda AC18 15\.03\.05\.05\. This affects the function formGetPortStatus of the file /bin/httpd\. The manipulation of the argument wan\.ipv6\.en results in stack\-based buffer overflow\. It is possible to launch the attack remotely\. The exploit has been released to the public and may be used for attacks\.

## リンク

- [NVD CVE\-2026\-154140](<https://nvd.nist.gov/vuln/detail/CVE-2026-154140>)
- [github\.com](<https://github.com/qwq-nm/CVE/tree/main/CVE19>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-154140>)
- [vuldb\.com](<https://vuldb.com/submit/1129705>)
- [vuldb\.com](<https://vuldb.com/vuln/459391>)
- [vuldb\.com](<https://vuldb.com/vuln/459391/cti>)
