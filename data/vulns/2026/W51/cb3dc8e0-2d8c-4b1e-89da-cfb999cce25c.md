---
{
  "uuid": "cb3dc8e0-2d8c-4b1e-89da-cfb999cce25c",
  "ids": [
    "CVE-2026-107101"
  ],
  "title": "Trellix HX Console Authentication Bypass by Spoofing Vulnerability",
  "summary": "An authentication bypass via host header injection vulnerability, exists in HX version 10.0.5. It leads to the attacker gaining the protected information.",
  "titleJa": "TrellixのEndpoint Security (HX) Serverにおけるスプーフィングによる認証回避に関する脆弱性",
  "summaryJa": "HXバージョン10.0.5には、ホストヘッダーインジェクションを介して認証をバイパスできる脆弱性が存在します。これにより、攻撃者が保護された情報を取得できる可能性があります。",
  "translation": "jvn",
  "jvnId": "JVNDB-2026-050154",
  "severity": "critical",
  "cvssScore": 10,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:N",
  "os": [
    "Network/Firmware"
  ],
  "languages": [],
  "products": [
    "trellix endpoint security hx server"
  ],
  "packages": [],
  "kev": {
    "dateAdded": "2026-12-30",
    "dueDate": "2027-01-02",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines.",
    "ransomware": false
  },
  "sources": [
    "nvd",
    "kev",
    "jvn"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-107101",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-107101"
    },
    {
      "kind": "detail",
      "url": "https://jvndb.jvn.jp/ja/contents/2026/JVNDB-2026-050154.html",
      "host": "jvndb.jvn.jp",
      "label": "JVN iPedia JVNDB-2026-050154"
    },
    {
      "kind": "reference",
      "url": "https://support.trellix.com/s/article/000015975",
      "host": "support.trellix.com",
      "label": "support.trellix.com"
    },
    {
      "kind": "reference",
      "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-107101",
      "host": "www.cisa.gov",
      "label": "www.cisa.gov"
    }
  ],
  "publishedAt": "2026-12-14T20:18:33.380Z",
  "updatedAt": "2026-12-30T18:52:14.193Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# TrellixのEndpoint Security \(HX\) Serverにおけるスプーフィングによる認証回避に関する脆弱性

- **ID**: CVE\-2026\-107101
- **危険度**: Critical（緊急） (CVSS 10.0) / 🔥 悪用確認 (CISA KEV)
- **OS**: Network/Firmware
- **公開**: 2026-12-14

## 概要（JVN iPedia）

HXバージョン10\.0\.5には、ホストヘッダーインジェクションを介して認証をバイパスできる脆弱性が存在します。これにより、攻撃者が保護された情報を取得できる可能性があります。

## 原文

An authentication bypass via host header injection vulnerability, exists in HX version 10\.0\.5\. It leads to the attacker gaining the protected information\.

## リンク

- [NVD CVE\-2026\-107101](<https://nvd.nist.gov/vuln/detail/CVE-2026-107101>)
- [JVN iPedia JVNDB\-2026\-050154](<https://jvndb.jvn.jp/ja/contents/2026/JVNDB-2026-050154.html>)
- [support\.trellix\.com](<https://support.trellix.com/s/article/000015975>)
- [www\.cisa\.gov](<https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-107101>)
