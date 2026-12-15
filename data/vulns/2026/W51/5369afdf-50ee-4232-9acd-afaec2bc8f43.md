---
{
  "uuid": "5369afdf-50ee-4232-9acd-afaec2bc8f43",
  "ids": [
    "CVE-2026-151118"
  ],
  "title": "A vulnerability was found in TRENDnet TEW-635BRM up to 20261115.",
  "summary": "A vulnerability was found in TRENDnet TEW-635BRM up to 20261115. This affects the function addPortForward/delPortForward of the file /usr/sbin/upnpd. The manipulation of the argument NewInternalClient/NewProtocol/NewRemoteHost results in os command injection. The attack can be launched remotely. The exploit has been made public and could be used. The vendor was contacted early about this disclosure but did not respond in any way.",
  "titleJa": "脆弱性はTRENDnet TEW-635BRMから20261115年まで発見された。",
  "summaryJa": "脆弱性はTRENDnet TEW-635BRMから20261115年まで発見された。。これは /usr/sbin/upnpd ファイルの addPortForward/delPortForward 関数に影響を与えます。。。。HgGument New InternalClient/NewProtocol/NewRemoteHost の操作は、コマンドの注入となります。。。。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 10,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151118",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151118"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ruanyi101/router-firmware-security-advisories/blob/main/tew-635brm/1.00.1c/TEW635BRM-F5/README.md",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-151118",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1097080",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/457273",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/457273/cti",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-12-14T14:17:15.597Z",
  "updatedAt": "2026-12-14T18:20:05.700Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# 脆弱性はTRENDnet TEW\-635BRMから20261115年まで発見された。

- **ID**: CVE\-2026\-151118
- **危険度**: Critical（緊急） (CVSS 10.0)
- **公開**: 2026-12-14

## 概要（機械翻訳）

脆弱性はTRENDnet TEW\-635BRMから20261115年まで発見された。。これは /usr/sbin/upnpd ファイルの addPortForward/delPortForward 関数に影響を与えます。。。。HgGument New InternalClient/NewProtocol/NewRemoteHost の操作は、コマンドの注入となります。。。。。

## 原文

A vulnerability was found in TRENDnet TEW\-635BRM up to 20261115\. This affects the function addPortForward/delPortForward of the file /usr/sbin/upnpd\. The manipulation of the argument NewInternalClient/NewProtocol/NewRemoteHost results in os command injection\. The attack can be launched remotely\. The exploit has been made public and could be used\. The vendor was contacted early about this disclosure but did not respond in any way\.

## リンク

- [NVD CVE\-2026\-151118](<https://nvd.nist.gov/vuln/detail/CVE-2026-151118>)
- [github\.com](<https://github.com/ruanyi101/router-firmware-security-advisories/blob/main/tew-635brm/1.00.1c/TEW635BRM-F5/README.md>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-151118>)
- [vuldb\.com](<https://vuldb.com/submit/1097080>)
- [vuldb\.com](<https://vuldb.com/vuln/457273>)
- [vuldb\.com](<https://vuldb.com/vuln/457273/cti>)
