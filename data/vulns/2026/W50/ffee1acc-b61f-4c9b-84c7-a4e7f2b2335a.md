---
{
  "uuid": "ffee1acc-b61f-4c9b-84c7-a4e7f2b2335a",
  "ids": [
    "CVE-2026-148706"
  ],
  "title": "N-able N-central before 2026.4.1 HF5 loads a Java class named by the stored value type of a profile setting, and request parameter bindin...",
  "summary": "N-able N-central before 2026.4.1 HF5 loads a Java class named by the stored value type of a profile setting, and request parameter binding allows a user to change that value type. An authenticated attacker with low privileges can cause the server to load a class of their choosing and execute arbitrary code as the N-central service account.",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Java/Kotlin"
  ],
  "products": [
    "n-able n-central"
  ],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://me.n-able.com/s/security-advisory/aArVy0000002tYHKAY",
      "host": "me.n-able.com",
      "label": "ベンダー発表 (me.n-able.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-148706",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-148706"
    }
  ],
  "publishedAt": "2026-12-09T15:18:59.523Z",
  "updatedAt": "2026-12-22T18:46:55.163Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50",
  "titleJa": "2026.4.1以前のN-able N-centralは、プロファイル設定のストアドバリュータイプによって指定されたJavaクラスをロードし、パラメータをバインドする。",
  "summaryJa": "N-able N-central before 2026.4.1 HF5はプロファイル設定のストアドバリュータイプによって指定されたJavaクラスをロードし、リクエストパラメータバインディングはユーザがその値タイプを変更できるようにする。....特権の低い認証された攻撃者は、サーバーが選択されたクラスをロードし、N-CentralサービスアカウントとしてJJRaryコードを実行する。は、サーバーが実行した。は、サーバーが実行した。"
}
---

# 2026\.4\.1以前のN\-able N\-centralは、プロファイル設定のストアドバリュータイプによって指定されたJavaクラスをロードし、パラメータをバインドする。

- **ID**: CVE\-2026\-148706
- **危険度**: High（重要） (CVSS 8.8)
- **言語**: Java/Kotlin
- **公開**: 2026-12-09

## 概要（機械翻訳）

N\-able N\-central before 2026\.4\.1 HF5はプロファイル設定のストアドバリュータイプによって指定されたJavaクラスをロードし、リクエストパラメータバインディングはユーザがその値タイプを変更できるようにする。\.\.\.\.特権の低い認証された攻撃者は、サーバーが選択されたクラスをロードし、N\-CentralサービスアカウントとしてJJRaryコードを実行する。は、サーバーが実行した。は、サーバーが実行した。

## 原文

N\-able N\-central before 2026\.4\.1 HF5 loads a Java class named by the stored value type of a profile setting, and request parameter binding allows a user to change that value type\. An authenticated attacker with low privileges can cause the server to load a class of their choosing and execute arbitrary code as the N\-central service account\.

## リンク

- [ベンダー発表 \(me\.n\-able\.com\)](<https://me.n-able.com/s/security-advisory/aArVy0000002tYHKAY>)
- [NVD CVE\-2026\-148706](<https://nvd.nist.gov/vuln/detail/CVE-2026-148706>)
