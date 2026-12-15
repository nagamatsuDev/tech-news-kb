---
{
  "uuid": "35ee99d5-d9b7-48bc-8cef-d34b3adbc3e6",
  "ids": [
    "CVE-2026-151114"
  ],
  "title": "A security vulnerability has been detected in BeikeShop up to 2.0.0.32.",
  "summary": "A security vulnerability has been detected in BeikeShop up to 2.0.0.32. This impacts the function verifyAndChangePassword of the file beike/Shop/Services/AccountService.php of the component Password Recovery. Such manipulation of the argument code leads to incorrect comparison. The attack may be performed from remote. The exploit has been disclosed publicly and may be used. The name of the patch is 1d0d946e992522b748d44818335d8a7af21708a3. Upgrading the affected component is advised.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151114",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151114"
    },
    {
      "kind": "patch",
      "url": "https://github.com/beikeshop/beikeshop/commit/1d0d946e992522b748d44818335d8a7af21708a3",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Usama-Hanif131/CVE-2026-151114",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/beikeshop/beikeshop/",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/beikeshop/beikeshop/issues/137",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/beikeshop/beikeshop/releases/tag/v2.0.0.32",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-151114",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-12-14T13:17:53.477Z",
  "updatedAt": "2026-12-14T19:18:29.010Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# A security vulnerability has been detected in BeikeShop up to 2\.0\.0\.32\.

- **ID**: CVE\-2026\-151114
- **危険度**: High（重要） (CVSS 7.3)
- **言語**: PHP
- **公開**: 2026-12-14

## 原文

A security vulnerability has been detected in BeikeShop up to 2\.0\.0\.32\. This impacts the function verifyAndChangePassword of the file beike/Shop/Services/AccountService\.php of the component Password Recovery\. Such manipulation of the argument code leads to incorrect comparison\. The attack may be performed from remote\. The exploit has been disclosed publicly and may be used\. The name of the patch is 1d0d946e992522b748d44818335d8a7af21708a3\. Upgrading the affected component is advised\.

## リンク

- [NVD CVE\-2026\-151114](<https://nvd.nist.gov/vuln/detail/CVE-2026-151114>)
- [修正 \(github\.com\)](<https://github.com/beikeshop/beikeshop/commit/1d0d946e992522b748d44818335d8a7af21708a3>)
- [github\.com](<https://github.com/Usama-Hanif131/CVE-2026-151114>)
- [github\.com](<https://github.com/beikeshop/beikeshop/>)
- [github\.com](<https://github.com/beikeshop/beikeshop/issues/137>)
- [github\.com](<https://github.com/beikeshop/beikeshop/releases/tag/v2.0.0.32>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-151114>)
