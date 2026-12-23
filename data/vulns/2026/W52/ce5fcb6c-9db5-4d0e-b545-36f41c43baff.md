---
{
  "uuid": "ce5fcb6c-9db5-4d0e-b545-36f41c43baff",
  "ids": [
    "CVE-2026-113805"
  ],
  "title": "Deserialization of untrusted data in the LabelArchive handler (AXInterface.LabelArchive.StringToObject) in Nextworld ScanWorkX 7.13.0.1 o...",
  "summary": "Deserialization of untrusted data in the LabelArchive handler (AXInterface.LabelArchive.StringToObject) in Nextworld ScanWorkX 7.13.0.1 on Windows allows an unauthenticated remote attacker to execute arbitrary code in the context of the ScanWorkX service account via a crafted length-prefixed XML request to TCP port 20001 containing a base64-encoded .NET BinaryFormatter payload in the LabelArchive element, which is deserialized with no type restriction.",
  "titleJa": "Nextworld ScanWorkX 7.1 3.0.1 o.. のLabelArchiveハンドラ(AXInterface.LabelArchive.StringToObject)における信頼できないデータのデシリアライズ",
  "summaryJa": "Windows上のNextworld ScanWorkX 7.13.0.1におけるLabelArchiveハンドラ(AXInterface.LabelArchive.StringToObject)の信頼できないデータのデシリアライズにより、未認証のリモートアタッカーは、タイプ制限なしでデシリアライズされるLabelArchive要素にbase64エンコードされた.NET BinaryFormatterペイロードを含む、長プレフィックスされたXMLリクエストをTCPポート20001に移植することで、ScanWorkXサービスアカウントのコンテキストでZ%raryコードを実行することができる。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.3,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [
    "Windows"
  ],
  "languages": [
    "C#/.NET"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-113805",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-113805"
    },
    {
      "kind": "reference",
      "url": "https://github.com/jcarpenter-r7/ScanWorkX-PoCs/blob/387329d039fe7f12ff821bd3350da24308ca0a0e/deserialization.py",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.rapid7.com/blog/post/ve-cve-2026-113805-cve-2026-113806-cve-2026-113807-cloud-inventory-scanworkx/",
      "host": "www.rapid7.com",
      "label": "www.rapid7.com"
    }
  ],
  "publishedAt": "2026-12-22T22:19:44.340Z",
  "updatedAt": "2026-12-22T22:19:44.340Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# Nextworld ScanWorkX 7\.1 3\.0\.1 o\.\. のLabelArchiveハンドラ\(AXInterface\.LabelArchive\.StringToObject\)における信頼できないデータのデシリアライズ

- **ID**: CVE\-2026\-113805
- **危険度**: Critical（緊急） (CVSS 9.3)
- **OS**: Windows
- **言語**: C\#/\.NET
- **公開**: 2026-12-22

## 概要（機械翻訳）

Windows上のNextworld ScanWorkX 7\.13\.0\.1におけるLabelArchiveハンドラ\(AXInterface\.LabelArchive\.StringToObject\)の信頼できないデータのデシリアライズにより、未認証のリモートアタッカーは、タイプ制限なしでデシリアライズされるLabelArchive要素にbase64エンコードされた\.NET BinaryFormatterペイロードを含む、長プレフィックスされたXMLリクエストをTCPポート20001に移植することで、ScanWorkXサービスアカウントのコンテキストでZ%raryコードを実行することができる。

## 原文

Deserialization of untrusted data in the LabelArchive handler \(AXInterface\.LabelArchive\.StringToObject\) in Nextworld ScanWorkX 7\.13\.0\.1 on Windows allows an unauthenticated remote attacker to execute arbitrary code in the context of the ScanWorkX service account via a crafted length\-prefixed XML request to TCP port 20001 containing a base64\-encoded \.NET BinaryFormatter payload in the LabelArchive element, which is deserialized with no type restriction\.

## リンク

- [NVD CVE\-2026\-113805](<https://nvd.nist.gov/vuln/detail/CVE-2026-113805>)
- [github\.com](<https://github.com/jcarpenter-r7/ScanWorkX-PoCs/blob/387329d039fe7f12ff821bd3350da24308ca0a0e/deserialization.py>)
- [www\.rapid7\.com](<https://www.rapid7.com/blog/post/ve-cve-2026-113805-cve-2026-113806-cve-2026-113807-cloud-inventory-scanworkx/>)
