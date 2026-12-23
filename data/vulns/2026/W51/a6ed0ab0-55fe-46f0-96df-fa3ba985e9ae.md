---
{
  "uuid": "a6ed0ab0-55fe-46f0-96df-fa3ba985e9ae",
  "ids": [
    "CVE-2026-146807"
  ],
  "title": "Joomla Extension - joomunited.com - Unauthenticated arbitrary file read via XML import in Dropfiles extension 1.0.0-6.5.18 - The XML impo...",
  "summary": "Joomla Extension - joomunited.com - Unauthenticated arbitrary file read via XML import in Dropfiles extension 1.0.0-6.5.18 - The XML import tasks lacked permission checks and read the download link of imported file entries from arbitrary local paths, allowing unauthenticated attackers to import server files such as configuration.php as downloadable files.",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:L/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-146807",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-146807"
    },
    {
      "kind": "reference",
      "url": "https://mysites.guru/blog/dropfiles-6-6-0-security-release/",
      "host": "mysites.guru",
      "label": "mysites.guru"
    },
    {
      "kind": "reference",
      "url": "https://www.joomunited.com/changelog/dropfiles-changelog",
      "host": "www.joomunited.com",
      "label": "www.joomunited.com"
    },
    {
      "kind": "reference",
      "url": "https://www.joomunited.com/products/dropfiles",
      "host": "www.joomunited.com",
      "label": "www.joomunited.com"
    }
  ],
  "publishedAt": "2026-12-16T22:22:12.287Z",
  "updatedAt": "2026-12-18T22:57:24.813Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51",
  "titleJa": "Joomla Extension -joomunited.com - 図12.0.6.5.18 - 図12.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.4.10.4.4.4.4.4.4.10.4.10.10.4.10.4.10.10.10.10.10.4.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.10.1010.10.10.101010.10.10.1010.10.10.10.10.10.10.10.10.10.10.101010.10.10.10.10.10.10.10.10.10.10.10.1010101010.10.10.10.1010.1010.10.10.10.10.10.10.10.10.10.10",
  "summaryJa": "Joomla Extension-joomunited.com - 未認証 図形ファイル拡張子でXMLインポートを介して読み込まれる図形ファイル 1.0.0-6.5.18 - XMLインポートタスクにはパーミッションチェックが欠如しており、かつ、JWWaryローカルパスからインポートされたファイルエントリのダウンロードリンクを読み取ることができる。"
}
---

# Joomla Extension \-joomunited\.com \- 図12\.0\.6\.5\.18 \- 図12\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.4\.10\.4\.4\.4\.4\.4\.4\.10\.4\.10\.10\.4\.10\.4\.10\.10\.10\.10\.10\.4\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.1010\.10\.10\.101010\.10\.10\.1010\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.101010\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10\.1010101010\.10\.10\.10\.1010\.1010\.10\.10\.10\.10\.10\.10\.10\.10\.10\.10

- **ID**: CVE\-2026\-146807
- **危険度**: High（重要） (CVSS 8.8)
- **言語**: PHP
- **公開**: 2026-12-16

## 概要（機械翻訳）

Joomla Extension\-joomunited\.com \- 未認証 図形ファイル拡張子でXMLインポートを介して読み込まれる図形ファイル 1\.0\.0\-6\.5\.18 \- XMLインポートタスクにはパーミッションチェックが欠如しており、かつ、JWWaryローカルパスからインポートされたファイルエントリのダウンロードリンクを読み取ることができる。

## 原文

Joomla Extension \- joomunited\.com \- Unauthenticated arbitrary file read via XML import in Dropfiles extension 1\.0\.0\-6\.5\.18 \- The XML import tasks lacked permission checks and read the download link of imported file entries from arbitrary local paths, allowing unauthenticated attackers to import server files such as configuration\.php as downloadable files\.

## リンク

- [NVD CVE\-2026\-146807](<https://nvd.nist.gov/vuln/detail/CVE-2026-146807>)
- [mysites\.guru](<https://mysites.guru/blog/dropfiles-6-6-0-security-release/>)
- [www\.joomunited\.com](<https://www.joomunited.com/changelog/dropfiles-changelog>)
- [www\.joomunited\.com](<https://www.joomunited.com/products/dropfiles>)
