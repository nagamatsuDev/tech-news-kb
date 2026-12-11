---
{
  "uuid": "c731eff1-d5df-4c0e-8c3f-db5f5aa82c8e",
  "ids": [
    "CVE-2026-123911"
  ],
  "title": "ESX contains a use-after-free vulnerability in the I/O filter service.",
  "summary": "ESX contains a use-after-free vulnerability in the I/O filter service. Broadcom has evaluated the severity of this issue to be in the Critical severity range with a maximum CVSSv3 base score of 9.8.\nAffected versions:\nVMware ESX 9.1.x.x: fixed in ESXi-9.1.2.0-25946735\nVMware ESX 9.0.x.x: fixed in ESXi-9.0.2.0200-25953133\nVMware ESX 8.0: fixed in ESXi80U3m-25926933\nVMware Cloud Foundation 5.x: fixed in 5.2.5\nVMware Telco Cloud Platform 5.0.x: fixed in KB463501\nVMware Telco Cloud Platform 5.1.x: fixed in KB463501",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-123911",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-123911"
    },
    {
      "kind": "reference",
      "url": "https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626",
      "host": "support.broadcom.com",
      "label": "support.broadcom.com"
    }
  ],
  "publishedAt": "2026-11-26T11:17:01.500Z",
  "updatedAt": "2026-12-01T12:17:28.993Z",
  "firstSeenAt": "2026-11-27T04:45:50.968Z",
  "week": "2026-W48",
  "titleJa": "ESXは、I/Oフィルタサービスに使用後フリーの脆弱性が含まれています。",
  "summaryJa": "ESXは、I/Oフィルタサービスに使用後フリーの脆弱性が含まれています。。。。。。。。。。。。。。)。。。。。)。。。。。。。)。。。。。。。。。。。。)。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。)。。。。。。。。。。。。。。。。。。。。。。。。。)。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。)。)。。。。。。。。。。。)。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。)。。。。。。。。。。。。。)。。)。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。)。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。Broadcomはこの問題の重大度を,HW8の最大CVSSv3ベーススコアを持つ重要な重大度範囲と評価した。...............................................................................................................................................................................................................................    !!!     !     . !!!影響を受けるバージョン: VMware ESXHg 1.3.x: ESXi-9.1.2.0-25946735 VMware ESxl.0.x: ESXi-9.0.2.0200-25953133 VMware ESX 8.0: ESXi80U3m-25926933 VMware Cloud 5.5.x: 5.2.5 VMware Telco Cloud 5.0.x: KB463501 VMware Telco Cloud 5.1.x: KB463501 に修正される。^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ ^ * ^ ^ ^ ^ *  * ^ * * 修正 ^  修正 *"
}
---

# ESXは、I/Oフィルタサービスに使用後フリーの脆弱性が含まれています。

- **ID**: CVE\-2026\-123911
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-11-26

## 概要（機械翻訳）

ESXは、I/Oフィルタサービスに使用後フリーの脆弱性が含まれています。。。。。。。。。。。。。。\)。。。。。\)。。。。。。。\)。。。。。。。。。。。。\)。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。\)。。。。。。。。。。。。。。。。。。。。。。。。。\)。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。\)。\)。。。。。。。。。。。\)。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。\)。。。。。。。。。。。。。\)。。\)。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。\)。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。Broadcomはこの問題の重大度を,HW8の最大CVSSv3ベーススコアを持つ重要な重大度範囲と評価した。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.    \!\!\!     \!     \. \!\!\!影響を受けるバージョン\: VMware ESXHg 1\.3\.x\: ESXi\-9\.1\.2\.0\-25946735 VMware ESxl\.0\.x\: ESXi\-9\.0\.2\.0200\-25953133 VMware ESX 8\.0\: ESXi80U3m\-25926933 VMware Cloud 5\.5\.x\: 5\.2\.5 VMware Telco Cloud 5\.0\.x\: KB463501 VMware Telco Cloud 5\.1\.x\: KB463501 に修正される。\^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \^ \* \^ \^ \^ \^ \*  \* \^ \* \* 修正 \^  修正 \*

## 原文

ESX contains a use\-after\-free vulnerability in the I/O filter service\. Broadcom has evaluated the severity of this issue to be in the Critical severity range with a maximum CVSSv3 base score of 9\.8\.  
Affected versions\:  
VMware ESX 9\.1\.x\.x\: fixed in ESXi\-9\.1\.2\.0\-25946735  
VMware ESX 9\.0\.x\.x\: fixed in ESXi\-9\.0\.2\.0200\-25953133  
VMware ESX 8\.0\: fixed in ESXi80U3m\-25926933  
VMware Cloud Foundation 5\.x\: fixed in 5\.2\.5  
VMware Telco Cloud Platform 5\.0\.x\: fixed in KB463501  
VMware Telco Cloud Platform 5\.1\.x\: fixed in KB463501

## リンク

- [NVD CVE\-2026\-123911](<https://nvd.nist.gov/vuln/detail/CVE-2026-123911>)
- [support\.broadcom\.com](<https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626>)
