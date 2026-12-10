---
{
  "uuid": "fcba2e3e-2fb8-413c-a8f7-1bb760ecc5c1",
  "ids": [
    "CVE-2026-105103"
  ],
  "title": "A backdoor in Elinktek UZ801 4G LTE USB Dongle firmware UFI003S_V03_ZX_DD_250226 and earlier allows the manufacturer to maintain persiste...",
  "summary": "A backdoor in Elinktek UZ801 4G LTE USB Dongle firmware UFI003S_V03_ZX_DD_250226 and earlier allows the manufacturer to maintain persistent remote control over all sold devices via a Command and Control server (imei.elinktek.cn:8090). The device automatically connects to the C2 server every 24 hours and transmits device telemetry including IMEI, ICCID, MAC address, serial number, firmware version, and WiFi SSID. The C2 server can respond with commands to: (1) remotely reboot the device, (2) perform factory reset erasing all user data, (3) change the web admin password, (4) change the WiFi password. The API also returns MQTT broker credentials enabling real-time bidirectional communication via imei.elinktek.cn:1883. The C2 API is unauthenticated and publicly accessible, allowing any attacker who knows a device IMEI and serial number to obtain MQTT credentials and send commands. This is an intentional backdoor, not a software vulnerability, as the C2 infrastructure is actively maintained and responds to requests.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-105103",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-105103"
    },
    {
      "kind": "reference",
      "url": "https://github.com/BlackHatExploitation/uz801-backdoor-research",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://sploitus.agency/articles/xitoy-dasturiy-ta-minotidagi-backdoorlar-sizni-kuzatmoqda/",
      "host": "sploitus.agency",
      "label": "sploitus.agency"
    }
  ],
  "publishedAt": "2026-12-04T03:17:04.313Z",
  "updatedAt": "2026-12-08T20:17:42.093Z",
  "firstSeenAt": "2026-12-04T11:25:46.745Z",
  "week": "2026-W49",
  "titleJa": "Elinktek UZ801 4G LTE USBドングルファームウェアUFI003S_V03_ZX_DD_250226のバックドアは、より早くメーカーが永続性を維持することができます。",
  "summaryJa": "Elinktek UZ801 4G LTE USBドングルファームウェアUFI003S_V03_ZX_DD_250226およびそれ以前のバックドアにより、メーカーは、コマンドおよびコントロールサーバー(imei.elinktek.cn:8090)を介して、販売されたすべてのデバイスに対する持続的なリモートコントロールを維持することができる。デバイスは、24時間ごとにC2サーバーに接続し、IMEI、ICCID、MACアドレス、シリアル番号、ファームウェアバージョン、およびWiFi SSIDを含むデバイステレメトリを送信します。。。、IMEI、ICCID、MACアドレス、シリアル番号、ファームウェアバージョン、およびWiFi SSID。"
}
---

# Elinktek UZ801 4G LTE USBドングルファームウェアUFI003S\_V03\_ZX\_DD\_250226のバックドアは、より早くメーカーが永続性を維持することができます。

- **ID**: CVE\-2026\-105103
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-04

## 概要（機械翻訳）

Elinktek UZ801 4G LTE USBドングルファームウェアUFI003S\_V03\_ZX\_DD\_250226およびそれ以前のバックドアにより、メーカーは、コマンドおよびコントロールサーバー\(imei\.elinktek\.cn\:8090\)を介して、販売されたすべてのデバイスに対する持続的なリモートコントロールを維持することができる。デバイスは、24時間ごとにC2サーバーに接続し、IMEI、ICCID、MACアドレス、シリアル番号、ファームウェアバージョン、およびWiFi SSIDを含むデバイステレメトリを送信します。。。、IMEI、ICCID、MACアドレス、シリアル番号、ファームウェアバージョン、およびWiFi SSID。

## 原文

A backdoor in Elinktek UZ801 4G LTE USB Dongle firmware UFI003S\_V03\_ZX\_DD\_250226 and earlier allows the manufacturer to maintain persistent remote control over all sold devices via a Command and Control server \(imei\.elinktek\.cn\:8090\)\. The device automatically connects to the C2 server every 24 hours and transmits device telemetry including IMEI, ICCID, MAC address, serial number, firmware version, and WiFi SSID\. The C2 server can respond with commands to\: \(1\) remotely reboot the device, \(2\) perform factory reset erasing all user data, \(3\) change the web admin password, \(4\) change the WiFi password\. The API also returns MQTT broker credentials enabling real\-time bidirectional communication via imei\.elinktek\.cn\:1883\. The C2 API is unauthenticated and publicly accessible, allowing any attacker who knows a device IMEI and serial number to obtain MQTT credentials and send commands\. This is an intentional backdoor, not a software vulnerability, as the C2 infrastructure is actively maintained and responds to requests\.

## リンク

- [NVD CVE\-2026\-105103](<https://nvd.nist.gov/vuln/detail/CVE-2026-105103>)
- [github\.com](<https://github.com/BlackHatExploitation/uz801-backdoor-research>)
- [sploitus\.agency](<https://sploitus.agency/articles/xitoy-dasturiy-ta-minotidagi-backdoorlar-sizni-kuzatmoqda/>)
