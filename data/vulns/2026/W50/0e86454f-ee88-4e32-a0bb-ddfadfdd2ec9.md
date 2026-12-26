---
{
  "uuid": "0e86454f-ee88-4e32-a0bb-ddfadfdd2ec9",
  "ids": [
    "CVE-2026-22667"
  ],
  "title": "Iocharger firmware before 20261027 contains an unauthenticated OS command injection vulnerability in the Bluetooth LE user registration h...",
  "summary": "Iocharger firmware before 20261027 contains an unauthenticated OS command injection vulnerability in the Bluetooth LE user registration handler on factory-default chargers. Attackers within Bluetooth range can register with crafted account details to execute commands as root and steal OCPP backend credentials to impersonate the charger.",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:A/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-22667",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-22667"
    },
    {
      "kind": "reference",
      "url": "https://signal11.io/advisories/iocharger-bluetooth-pre-auth-remote-code-execution",
      "host": "signal11.io",
      "label": "signal11.io"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/iocharger-firmware-before-20261027-os-command-injection-via-bluetooth-le-registration",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-11T15:19:48.860Z",
  "updatedAt": "2026-12-11T17:20:52.670Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50",
  "titleJa": "Iochargerファームウェアは、20261027以前のBluetooth LEユーザー登録に認証されていないOSコマンドインジェクション脆弱性が含まれています。",
  "summaryJa": "20261027以前のIochargerファームウェアには、工場デフォルト充電器のBluetooth LEユーザー登録ハンドラに、認証されていないOSコマンド注入脆弱性が含まれています。。Bluetooth レンジ内の攻撃者は、アカウントの詳細をグラフ化して登録し、OCPP バックエンドの認証情報をルートおよび盗聴して充電器を偽装できます。"
}
---

# Iochargerファームウェアは、20261027以前のBluetooth LEユーザー登録に認証されていないOSコマンドインジェクション脆弱性が含まれています。

- **ID**: CVE\-2026\-22667
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-11

## 概要（機械翻訳）

20261027以前のIochargerファームウェアには、工場デフォルト充電器のBluetooth LEユーザー登録ハンドラに、認証されていないOSコマンド注入脆弱性が含まれています。。Bluetooth レンジ内の攻撃者は、アカウントの詳細をグラフ化して登録し、OCPP バックエンドの認証情報をルートおよび盗聴して充電器を偽装できます。

## 原文

Iocharger firmware before 20261027 contains an unauthenticated OS command injection vulnerability in the Bluetooth LE user registration handler on factory\-default chargers\. Attackers within Bluetooth range can register with crafted account details to execute commands as root and steal OCPP backend credentials to impersonate the charger\.

## リンク

- [NVD CVE\-2026\-22667](<https://nvd.nist.gov/vuln/detail/CVE-2026-22667>)
- [signal11\.io](<https://signal11.io/advisories/iocharger-bluetooth-pre-auth-remote-code-execution>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/iocharger-firmware-before-20261027-os-command-injection-via-bluetooth-le-registration>)
