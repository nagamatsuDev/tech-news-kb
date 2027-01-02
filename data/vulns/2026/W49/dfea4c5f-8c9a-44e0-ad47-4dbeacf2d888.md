---
{
  "uuid": "dfea4c5f-8c9a-44e0-ad47-4dbeacf2d888",
  "ids": [
    "CVE-2026-138710"
  ],
  "title": "An out-of-bounds read vulnerability in WatchGuard Endpoint Security's network stream processing driver allows an attacker able to registe...",
  "summary": "An out-of-bounds read vulnerability in WatchGuard Endpoint Security's network stream processing driver allows an attacker able to register a malicious or compromised stream parser to crash the kernel or disclose kernel memory contents by submitting mail stream metadata containing an out-of-range offset.",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-138710",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-138710"
    },
    {
      "kind": "reference",
      "url": "https://psirt.watchguard.com/CVE-2026-138710",
      "host": "psirt.watchguard.com",
      "label": "psirt.watchguard.com"
    }
  ],
  "publishedAt": "2026-12-02T17:17:26.150Z",
  "updatedAt": "2026-12-02T19:13:40.977Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49",
  "titleJa": "WatchGuard Endpoint Securityのネットワークストリーム処理ドライバは、読み出し脆弱性を回避し、攻撃者が登録できる。",
  "summaryJa": "WatchGuard Endpoint Securityのネットワークストリーム処理ドライバは、攻撃者が悪意ある、または侵害されたストリームパーザを登録して、カーネルをクラッシュさせたり、範囲外のオフセットを含むメールストリームメタデータを送信してカーネルメモリコンテンツが開示したりすることができる。"
}
---

# WatchGuard Endpoint Securityのネットワークストリーム処理ドライバは、読み出し脆弱性を回避し、攻撃者が登録できる。

- **ID**: CVE\-2026\-138710
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-02

## 概要（機械翻訳）

WatchGuard Endpoint Securityのネットワークストリーム処理ドライバは、攻撃者が悪意ある、または侵害されたストリームパーザを登録して、カーネルをクラッシュさせたり、範囲外のオフセットを含むメールストリームメタデータを送信してカーネルメモリコンテンツが開示したりすることができる。

## 原文

An out\-of\-bounds read vulnerability in WatchGuard Endpoint Security's network stream processing driver allows an attacker able to register a malicious or compromised stream parser to crash the kernel or disclose kernel memory contents by submitting mail stream metadata containing an out\-of\-range offset\.

## リンク

- [NVD CVE\-2026\-138710](<https://nvd.nist.gov/vuln/detail/CVE-2026-138710>)
- [psirt\.watchguard\.com](<https://psirt.watchguard.com/CVE-2026-138710>)
