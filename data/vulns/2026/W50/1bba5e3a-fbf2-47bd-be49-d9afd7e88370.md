---
{
  "uuid": "1bba5e3a-fbf2-47bd-be49-d9afd7e88370",
  "ids": [
    "CVE-2026-147989"
  ],
  "title": "Use of uninitialized variable in Dawn in Google Chrome on on Android prior to 159.0.8154.58 allowed a remote attacker to execute arbitrar...",
  "summary": "Use of uninitialized variable in Dawn in Google Chrome on on Android prior to 159.0.8154.58 allowed a remote attacker to execute arbitrary code outside the sandbox via a crafted HTML page. (Chromium security severity: Critical)",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.6,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:H/A:H",
  "os": [
    "Android"
  ],
  "languages": [],
  "products": [
    "google chrome"
  ],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01009249016.html",
      "host": "chromereleases.googleblog.com",
      "label": "ベンダー発表 (chromereleases.googleblog.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147989",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-147989"
    },
    {
      "kind": "reference",
      "url": "https://issues.chromium.org/issues/589728740",
      "host": "issues.chromium.org",
      "label": "issues.chromium.org"
    }
  ],
  "publishedAt": "2026-12-09T07:23:12.550Z",
  "updatedAt": "2026-12-10T20:54:31.513Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50",
  "titleJa": "Android上でGoogle Chrome上でDownで初期化されていない変数を使用することで、159.0.8154.58以前にリモートアタッカーがHgiXarを実行することができるようになった。",
  "summaryJa": "Android上では、159.0.8154.58以前のDownで初期化されていない変数を使用することで、リモートアタッカーは、グラフ化されたHTMLページを介してサンドボックスの外側でHg***コードを実行することができる。は、...................................... # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #'''#'' #'''(クロムのセキュリティの厳しさ:批判):クローム:クローム:クローム:クローム: クローム : クローム : クローム : クローム : クローム : クローム : クローム : クローム クローム クローム : クローム : クローム : クローム : クローム : クローム : : クローム : クローム : : : クローム : : : クローム : : : クローム : : : : クローム : : : : : : : クローム : : : : : : クローム : : : : クローム : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : : :"
}
---

# Android上でGoogle Chrome上でDownで初期化されていない変数を使用することで、159\.0\.8154\.58以前にリモートアタッカーがHgiXarを実行することができるようになった。

- **ID**: CVE\-2026\-147989
- **危険度**: Critical（緊急） (CVSS 9.6)
- **OS**: Android
- **公開**: 2026-12-09

## 概要（機械翻訳）

Android上では、159\.0\.8154\.58以前のDownで初期化されていない変数を使用することで、リモートアタッカーは、グラフ化されたHTMLページを介してサンドボックスの外側でHg\*\*\*コードを実行することができる。は、\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \#'''\#'' \#'''\(クロムのセキュリティの厳しさ\:批判\)\:クローム\:クローム\:クローム\:クローム\: クローム \: クローム \: クローム \: クローム \: クローム \: クローム \: クローム \: クローム クローム クローム \: クローム \: クローム \: クローム \: クローム \: クローム \: \: クローム \: クローム \: \: \: クローム \: \: \: クローム \: \: \: クローム \: \: \: \: クローム \: \: \: \: \: \: \: クローム \: \: \: \: \: \: クローム \: \: \: \: クローム \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \:

## 原文

Use of uninitialized variable in Dawn in Google Chrome on on Android prior to 159\.0\.8154\.58 allowed a remote attacker to execute arbitrary code outside the sandbox via a crafted HTML page\. \(Chromium security severity\: Critical\)

## リンク

- [ベンダー発表 \(chromereleases\.googleblog\.com\)](<https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01009249016.html>)
- [NVD CVE\-2026\-147989](<https://nvd.nist.gov/vuln/detail/CVE-2026-147989>)
- [issues\.chromium\.org](<https://issues.chromium.org/issues/589728740>)
