---
{
  "uuid": "1ffce5a6-60c9-413e-956c-c67cedfcae0a",
  "ids": [
    "CVE-2026-148047"
  ],
  "title": "Use after free in Media in Google Chrome prior to 159.0.8154.58 allowed a remote attacker to execute arbitrary code inside the sandbox vi...",
  "summary": "Use after free in Media in Google Chrome prior to 159.0.8154.58 allowed a remote attacker to execute arbitrary code inside the sandbox via a crafted HTML page. (Chromium security severity: Low)",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
  "os": [],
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-148047",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-148047"
    }
  ],
  "publishedAt": "2026-12-09T07:23:25.030Z",
  "updatedAt": "2026-12-15T20:46:42.927Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50",
  "titleJa": "Google Chromeで無料配布された後、リモート攻撃者がGoogle Chrome上でHbitraryコードを実行することができるようになった。",
  "summaryJa": "Google Chromeで無料で使用したあと、159.0.8154.58以前には、リモートアタッカーは、グラフ化されたHTMLページを介してサンドボックス内でHgbitraryコードを実行することができた。。は、Google Chromeは、Google Chromeのブラウザから、Google Chromeにアクセスできる。は、Google Chromeは、Google Chromeブラウザから、Google Chromeブラウザから、Google Chromeに、Google Chromeに、リモートアタッカーが、ブラウザからアクセスし、ブラウザから、ブラウザから、ブラウザから、ブラウザから、ブラウザから、ブラウザ、ブラウザ、ブラウザ、ブラウザ、ブラウザ、その他へ、ブラウザ、ブラウザ、その他へ、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、その他、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、その他、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、その他、デバイス、デバイス、その他、それぞれ、それぞれ、それぞれ、それぞれ、それぞれが、それぞれ、それぞれ、それぞれ、それぞれ、それぞれ、それぞれが、それぞれ、それぞれ、それぞれ、それぞれが、それぞれが、それぞれ、それぞれ、それぞれ、それぞれ、Googleな。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。(クロムのセキュリティの厳しさ:低い)"
}
---

# Google Chromeで無料配布された後、リモート攻撃者がGoogle Chrome上でHbitraryコードを実行することができるようになった。

- **ID**: CVE\-2026\-148047
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-09

## 概要（機械翻訳）

Google Chromeで無料で使用したあと、159\.0\.8154\.58以前には、リモートアタッカーは、グラフ化されたHTMLページを介してサンドボックス内でHgbitraryコードを実行することができた。。は、Google Chromeは、Google Chromeのブラウザから、Google Chromeにアクセスできる。は、Google Chromeは、Google Chromeブラウザから、Google Chromeブラウザから、Google Chromeに、Google Chromeに、リモートアタッカーが、ブラウザからアクセスし、ブラウザから、ブラウザから、ブラウザから、ブラウザから、ブラウザから、ブラウザ、ブラウザ、ブラウザ、ブラウザ、ブラウザ、その他へ、ブラウザ、ブラウザ、その他へ、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、その他、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、その他、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、デバイス、その他、デバイス、デバイス、その他、それぞれ、それぞれ、それぞれ、それぞれ、それぞれが、それぞれ、それぞれ、それぞれ、それぞれ、それぞれ、それぞれが、それぞれ、それぞれ、それぞれ、それぞれが、それぞれが、それぞれ、それぞれ、それぞれ、それぞれ、Googleな。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。\(クロムのセキュリティの厳しさ\:低い\)

## 原文

Use after free in Media in Google Chrome prior to 159\.0\.8154\.58 allowed a remote attacker to execute arbitrary code inside the sandbox via a crafted HTML page\. \(Chromium security severity\: Low\)

## リンク

- [ベンダー発表 \(chromereleases\.googleblog\.com\)](<https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01009249016.html>)
- [NVD CVE\-2026\-148047](<https://nvd.nist.gov/vuln/detail/CVE-2026-148047>)
