---
{
  "uuid": "e21cee19-fe64-4ae0-8fdf-7b3403cda2df",
  "ids": [
    "CVE-2026-80325"
  ],
  "title": "Ping Identity PingIDM Incorrect Permission Assignment for Critical Resource Vulnerability",
  "summary": "Incorrect Permission Assignment for Critical Resource vulnerability in PingIDM allows an authenticated user to use policy object validation to execute arbitrary scripts on the IDM server. This could allow a user to gain unauthorized control over the application. New installations of versions 8.1.2, 8.0.3, and 7.5.4 are unaffected by default, but upgrading to one of these versions requires a configuration update.",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.9,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H",
  "os": [],
  "languages": [],
  "products": [
    "pingidentity pingidm"
  ],
  "packages": [],
  "kev": {
    "dateAdded": "2026-12-04",
    "dueDate": "2026-12-07",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines.",
    "ransomware": false
  },
  "sources": [
    "nvd",
    "kev"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-80325",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-80325"
    },
    {
      "kind": "reference",
      "url": "https://product-downloads.pingidentity.com/browse/idm/featured",
      "host": "product-downloads.pingidentity.com",
      "label": "product-downloads.pingidentity.com"
    },
    {
      "kind": "reference",
      "url": "https://support.pingidentity.com/s/article/PingIDM-SECADV202607",
      "host": "support.pingidentity.com",
      "label": "support.pingidentity.com"
    },
    {
      "kind": "reference",
      "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-80325",
      "host": "www.cisa.gov",
      "label": "www.cisa.gov"
    }
  ],
  "publishedAt": "2026-12-02T21:18:17.430Z",
  "updatedAt": "2026-12-05T05:19:42.103Z",
  "firstSeenAt": "2026-12-03T21:58:32.658Z",
  "week": "2026-W49",
  "titleJa": "PingIDPingIDM不正なパーミッション割り当てによる重要なリソース脆弱性",
  "summaryJa": "PingIDM における重要なリソース脆弱性に対する不正な許可割り当てにより、認証されたユーザはポリシーオブジェクト検証を使用して IDM サーバー上で Jlarary スクリプトを実行できます。これにより、ユーザはアプリケーションを不正に制御できます。アプリケーション。 ) )バージョン 8.1.2, 8.0.3, 7.5.4 の新しいインストールはデフォルトでは影響を受けないが、これらのバージョンにアップグレードするには構成更新が必要となる。"
}
---

# PingIDPingIDM不正なパーミッション割り当てによる重要なリソース脆弱性

- **ID**: CVE\-2026\-80325
- **危険度**: Critical（緊急） (CVSS 9.9) / 🔥 悪用確認 (CISA KEV)
- **公開**: 2026-12-02

## 概要（機械翻訳）

PingIDM における重要なリソース脆弱性に対する不正な許可割り当てにより、認証されたユーザはポリシーオブジェクト検証を使用して IDM サーバー上で Jlarary スクリプトを実行できます。これにより、ユーザはアプリケーションを不正に制御できます。アプリケーション。 \) \)バージョン 8\.1\.2, 8\.0\.3, 7\.5\.4 の新しいインストールはデフォルトでは影響を受けないが、これらのバージョンにアップグレードするには構成更新が必要となる。

## 原文

Incorrect Permission Assignment for Critical Resource vulnerability in PingIDM allows an authenticated user to use policy object validation to execute arbitrary scripts on the IDM server\. This could allow a user to gain unauthorized control over the application\. New installations of versions 8\.1\.2, 8\.0\.3, and 7\.5\.4 are unaffected by default, but upgrading to one of these versions requires a configuration update\.

## リンク

- [NVD CVE\-2026\-80325](<https://nvd.nist.gov/vuln/detail/CVE-2026-80325>)
- [product\-downloads\.pingidentity\.com](<https://product-downloads.pingidentity.com/browse/idm/featured>)
- [support\.pingidentity\.com](<https://support.pingidentity.com/s/article/PingIDM-SECADV202607>)
- [www\.cisa\.gov](<https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-80325>)
