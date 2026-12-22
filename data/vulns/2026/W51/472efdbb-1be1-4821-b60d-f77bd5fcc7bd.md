---
{
  "uuid": "472efdbb-1be1-4821-b60d-f77bd5fcc7bd",
  "ids": [
    "CVE-2026-153253"
  ],
  "title": "Race condition in V8 in Google Chrome prior to 159.0.8154.107 allowed a remote attacker who had compromised the renderer process to poten...",
  "summary": "Race condition in V8 in Google Chrome prior to 159.0.8154.107 allowed a remote attacker who had compromised the renderer process to potentially execute arbitrary code outside the sandbox via a crafted HTML page. (Chromium security severity: Medium)",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:C/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-153253",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-153253"
    },
    {
      "kind": "reference",
      "url": "https://issues.chromium.org/issues/592453996",
      "host": "issues.chromium.org",
      "label": "issues.chromium.org"
    }
  ],
  "publishedAt": "2026-12-16T00:23:51.460Z",
  "updatedAt": "2026-12-21T16:07:39.757Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# Race condition in V8 in Google Chrome prior to 159\.0\.8154\.107 allowed a remote attacker who had compromised the renderer process to poten\.\.\.

- **ID**: CVE\-2026\-153253
- **危険度**: High（重要） (CVSS 8.3)
- **公開**: 2026-12-16

## 原文

Race condition in V8 in Google Chrome prior to 159\.0\.8154\.107 allowed a remote attacker who had compromised the renderer process to potentially execute arbitrary code outside the sandbox via a crafted HTML page\. \(Chromium security severity\: Medium\)

## リンク

- [ベンダー発表 \(chromereleases\.googleblog\.com\)](<https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_0515809033.html>)
- [NVD CVE\-2026\-153253](<https://nvd.nist.gov/vuln/detail/CVE-2026-153253>)
- [issues\.chromium\.org](<https://issues.chromium.org/issues/592453996>)
