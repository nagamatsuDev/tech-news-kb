---
{
  "uuid": "2ecdf6f6-0ae4-4de1-b7de-ba692aab6fbb",
  "ids": [
    "CVE-2026-151117"
  ],
  "title": "A vulnerability has been found in TRENDnet TEW-635BRM up to 20261115.",
  "summary": "A vulnerability has been found in TRENDnet TEW-635BRM up to 20261115. Affected by this issue is the function ping_test/vpn_connect/vpn_drop of the file /usr/sbin/setup.cgi. The manipulation of the argument c4_IPAddr/policy_name leads to os command injection. The attack can be initiated remotely. The exploit has been disclosed to the public and may be used. The vendor was contacted early about this disclosure but did not respond in any way.",
  "titleJa": "TRENDnet TEW-635BRMでは20261115まで脆弱性が発見された。",
  "summaryJa": "TRENDnet TEW-635BRMでは20261115まで脆弱性が発見された。。。。。。。。。この問題の影響は、 /usr/sbin/setup.cgi.jsonファイルの関数ping_test/vpn_connect/vpn_dropです。。。HgGument c4_IPAddr/policy_name の操作は、コマンドの注入につながります。。。。。。。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.9,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151117",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151117"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ruanyi101/router-firmware-security-advisories/blob/main/tew-635brm/1.00.1c/TEW635BRM-F4/README.md",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-151117",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1097079",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/457272",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/457272/cti",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-12-14T14:17:15.343Z",
  "updatedAt": "2026-12-15T00:18:14.737Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# TRENDnet TEW\-635BRMでは20261115まで脆弱性が発見された。

- **ID**: CVE\-2026\-151117
- **危険度**: Critical（緊急） (CVSS 9.9)
- **公開**: 2026-12-14

## 概要（機械翻訳）

TRENDnet TEW\-635BRMでは20261115まで脆弱性が発見された。。。。。。。。。この問題の影響は、 /usr/sbin/setup\.cgi\.jsonファイルの関数ping\_test/vpn\_connect/vpn\_dropです。。。HgGument c4\_IPAddr/policy\_name の操作は、コマンドの注入につながります。。。。。。。。

## 原文

A vulnerability has been found in TRENDnet TEW\-635BRM up to 20261115\. Affected by this issue is the function ping\_test/vpn\_connect/vpn\_drop of the file /usr/sbin/setup\.cgi\. The manipulation of the argument c4\_IPAddr/policy\_name leads to os command injection\. The attack can be initiated remotely\. The exploit has been disclosed to the public and may be used\. The vendor was contacted early about this disclosure but did not respond in any way\.

## リンク

- [NVD CVE\-2026\-151117](<https://nvd.nist.gov/vuln/detail/CVE-2026-151117>)
- [github\.com](<https://github.com/ruanyi101/router-firmware-security-advisories/blob/main/tew-635brm/1.00.1c/TEW635BRM-F4/README.md>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-151117>)
- [vuldb\.com](<https://vuldb.com/submit/1097079>)
- [vuldb\.com](<https://vuldb.com/vuln/457272>)
- [vuldb\.com](<https://vuldb.com/vuln/457272/cti>)
