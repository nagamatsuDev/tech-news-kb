---
{
  "uuid": "8c6abedb-4a8c-41ac-a6e3-16baf5cbc477",
  "ids": [
    "CVE-2026-160799"
  ],
  "title": "Krayin CRM before 2.2.9 contains a password reset poisoning vulnerability in the admin forgot-password flow that allows unauthenticated a...",
  "summary": "Krayin CRM before 2.2.9 contains a password reset poisoning vulnerability in the admin forgot-password flow that allows unauthenticated attackers to take over administrator accounts. The password reset email builds its reset link with route(), which takes the host from the client-supplied Host header of the POST /admin/forget-password request, and the application does not pin or validate the host. An attacker can request a reset for a known admin email address with a forged Host header so the victim receives a genuine reset email whose link points to an attacker-controlled host and carries a valid reset token; when the victim opens the link, the attacker obtains the token and can use it on the real site to set a new password.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160799",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160799"
    },
    {
      "kind": "patch",
      "url": "https://github.com/krayin/laravel-crm/commit/0720e707dbb8126e8964a77ebf359986cf1b7192",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/krayin/laravel-crm",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/krayin/laravel-crm/releases/tag/v2.2.9",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/krayin-crm-before-2.2.9-account-takeover-via-host-header-poisoning-in-admin-password-reset",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-30T18:19:23.423Z",
  "updatedAt": "2026-12-30T21:18:28.270Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# Krayin CRM before 2\.2\.9 contains a password reset poisoning vulnerability in the admin forgot\-password flow that allows unauthenticated a\.\.\.

- **ID**: CVE\-2026\-160799
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-30

## 原文

Krayin CRM before 2\.2\.9 contains a password reset poisoning vulnerability in the admin forgot\-password flow that allows unauthenticated attackers to take over administrator accounts\. The password reset email builds its reset link with route\(\), which takes the host from the client\-supplied Host header of the POST /admin/forget\-password request, and the application does not pin or validate the host\. An attacker can request a reset for a known admin email address with a forged Host header so the victim receives a genuine reset email whose link points to an attacker\-controlled host and carries a valid reset token; when the victim opens the link, the attacker obtains the token and can use it on the real site to set a new password\.

## リンク

- [NVD CVE\-2026\-160799](<https://nvd.nist.gov/vuln/detail/CVE-2026-160799>)
- [修正 \(github\.com\)](<https://github.com/krayin/laravel-crm/commit/0720e707dbb8126e8964a77ebf359986cf1b7192>)
- [github\.com](<https://github.com/krayin/laravel-crm>)
- [github\.com](<https://github.com/krayin/laravel-crm/releases/tag/v2.2.9>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/krayin-crm-before-2.2.9-account-takeover-via-host-header-poisoning-in-admin-password-reset>)
