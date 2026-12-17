---
{
  "uuid": "ef366060-da3b-49ca-abfe-2da0e1eba9b1",
  "ids": [
    "CVE-2026-124849"
  ],
  "title": "Trusted Firmware-M (TF-M) contains an incorrect Image Signal Processor (ISP) security configuration in the Arm Corstone-320 platform impl...",
  "summary": "Trusted Firmware-M (TF-M) contains an incorrect Image Signal Processor (ISP) security configuration in the Arm Corstone-320 platform implementation.\n\n\n\nTF-M grants Non-secure software access to the Mali-C55 ISP control registers but does not configure the ISP memory master to issue Non-secure transactions.\n\n\n\nConsequently, a Non-secure application can use the ISP to write to Secure memory, bypassing the intended TrustZone isolation boundary. \n\n\n\nSuccessful exploitation can result in privileged Secure code execution, compromising the confidentiality, integrity and availability of Secure services.",
  "titleJa": "信頼されたファームウェア-M(TF-M)は、Arm Corstone-320プラットフォームインプロットに不正なイメージ信号プロセッサ(ISP)セキュリティ構成が含まれています。",
  "summaryJa": "Trusted Firmware-M (TF-M)は、Arm Corstone-320プラットフォーム実装において、不正なイメージ信号プロセッサ(ISP)セキュリティ構成を含む。TF-Mはマリ-C55 ISP管理レジスタへのソフトウェアアクセスを保証しているが、ISPメモリマスタは非セキュアトランザクションを発行するよう構成していない。これにより、非セキュアなアプリケーションは、意図したTrustZone分離境界をバイパスして、ISPを使用してセキュアメモリに書き込みることができる。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.3,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-124849",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-124849"
    },
    {
      "kind": "reference",
      "url": "https://review.trustedfirmware.org/plugins/gitiles/TF-M/trusted-firmware-m/+/d4c979550248d1930da34fb8ea250ca6a946b39c",
      "host": "review.trustedfirmware.org",
      "label": "review.trustedfirmware.org"
    },
    {
      "kind": "reference",
      "url": "https://trustedfirmware-m.readthedocs.io/en/latest/security/security_advisories/0017_configure_cs320_ISP_as_non-secure.html",
      "host": "trustedfirmware-m.readthedocs.io",
      "label": "trustedfirmware-m.readthedocs.io"
    }
  ],
  "publishedAt": "2026-12-16T12:18:19.550Z",
  "updatedAt": "2026-12-16T12:18:19.550Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# 信頼されたファームウェア\-M\(TF\-M\)は、Arm Corstone\-320プラットフォームインプロットに不正なイメージ信号プロセッサ\(ISP\)セキュリティ構成が含まれています。

- **ID**: CVE\-2026\-124849
- **危険度**: Critical（緊急） (CVSS 9.3)
- **公開**: 2026-12-16

## 概要（機械翻訳）

Trusted Firmware\-M \(TF\-M\)は、Arm Corstone\-320プラットフォーム実装において、不正なイメージ信号プロセッサ\(ISP\)セキュリティ構成を含む。TF\-Mはマリ\-C55 ISP管理レジスタへのソフトウェアアクセスを保証しているが、ISPメモリマスタは非セキュアトランザクションを発行するよう構成していない。これにより、非セキュアなアプリケーションは、意図したTrustZone分離境界をバイパスして、ISPを使用してセキュアメモリに書き込みることができる。

## 原文

Trusted Firmware\-M \(TF\-M\) contains an incorrect Image Signal Processor \(ISP\) security configuration in the Arm Corstone\-320 platform implementation\.
  
TF\-M grants Non\-secure software access to the Mali\-C55 ISP control registers but does not configure the ISP memory master to issue Non\-secure transactions\.
  
Consequently, a Non\-secure application can use the ISP to write to Secure memory, bypassing the intended TrustZone isolation boundary\. 
  
Successful exploitation can result in privileged Secure code execution, compromising the confidentiality, integrity and availability of Secure services\.

## リンク

- [NVD CVE\-2026\-124849](<https://nvd.nist.gov/vuln/detail/CVE-2026-124849>)
- [review\.trustedfirmware\.org](<https://review.trustedfirmware.org/plugins/gitiles/TF-M/trusted-firmware-m/+/d4c979550248d1930da34fb8ea250ca6a946b39c>)
- [trustedfirmware\-m\.readthedocs\.io](<https://trustedfirmware-m.readthedocs.io/en/latest/security/security_advisories/0017_configure_cs320_ISP_as_non-secure.html>)
