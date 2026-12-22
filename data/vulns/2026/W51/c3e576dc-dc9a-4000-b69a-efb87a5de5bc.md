---
{
  "uuid": "c3e576dc-dc9a-4000-b69a-efb87a5de5bc",
  "ids": [
    "CVE-2026-153260"
  ],
  "title": "Use after free in Core in Google Chrome prior to 159.0.8154.107 allowed a remote attacker to execute arbitrary code outside the sandbox v...",
  "summary": "Use after free in Core in Google Chrome prior to 159.0.8154.107 allowed a remote attacker to execute arbitrary code outside the sandbox via a crafted HTML page. (Chromium security severity: Critical)",
  "titleJa": "Google Chromeで無料以降の使用は、リモート攻撃者がサンドボックスv.0.8154.107の外でHgbitraryコードを実行することを許可した。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.6,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:H/A:H",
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
      "url": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_0515809033.html",
      "host": "chromereleases.googleblog.com",
      "label": "ベンダー発表 (chromereleases.googleblog.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-153260",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-153260"
    },
    {
      "kind": "reference",
      "url": "https://issues.chromium.org/issues/589891956",
      "host": "issues.chromium.org",
      "label": "issues.chromium.org"
    }
  ],
  "publishedAt": "2026-12-16T00:23:52.313Z",
  "updatedAt": "2026-12-22T02:57:19.367Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# Google Chromeで無料以降の使用は、リモート攻撃者がサンドボックスv\.0\.8154\.107の外でHgbitraryコードを実行することを許可した。

- **ID**: CVE\-2026\-153260
- **危険度**: Critical（緊急） (CVSS 9.6)
- **公開**: 2026-12-16

## 原文

Use after free in Core in Google Chrome prior to 159\.0\.8154\.107 allowed a remote attacker to execute arbitrary code outside the sandbox via a crafted HTML page\. \(Chromium security severity\: Critical\)

## リンク

- [ベンダー発表 \(chromereleases\.googleblog\.com\)](<https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_0515809033.html>)
- [NVD CVE\-2026\-153260](<https://nvd.nist.gov/vuln/detail/CVE-2026-153260>)
- [issues\.chromium\.org](<https://issues.chromium.org/issues/589891956>)
