---
{
  "uuid": "ced71ba9-cfbf-4bbf-a8c5-7d00731b533f",
  "ids": [
    "CVE-2026-162062"
  ],
  "title": "Krayin CRM before 2.2.9 contains a password reset poisoning vulnerability that allows unauthenticated attackers to hijack reset tokens by...",
  "summary": "Krayin CRM before 2.2.9 contains a password reset poisoning vulnerability that allows unauthenticated attackers to hijack reset tokens by forging the HTTP Host header. Attackers can submit the admin forgot-password form with a victim's email so the reset link points to their host, capturing the token to take over accounts.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162062",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162062"
    },
    {
      "kind": "patch",
      "url": "https://github.com/krayin/laravel-crm/commit/0720e707dbb8126e8964a77ebf359986cf1b7192",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/krayin/laravel-crm/blob/v2.2.8/packages/Webkul/Admin/src/Http/Controllers/User/ForgotPasswordController.php#L41-L50",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/krayin/laravel-crm/blob/v2.2.8/packages/Webkul/Admin/src/Resources/views/emails/users/forget-password.blade.php#L11-L13",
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
      "url": "https://www.vulncheck.com/advisories/krayin-crm-before-2.2.9-password-reset-poisoning-via-host-header",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-29T19:25:52.773Z",
  "updatedAt": "2026-12-29T19:25:52.773Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# Krayin CRM before 2\.2\.9 contains a password reset poisoning vulnerability that allows unauthenticated attackers to hijack reset tokens by\.\.\.

- **ID**: CVE\-2026\-162062
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-29

## 原文

Krayin CRM before 2\.2\.9 contains a password reset poisoning vulnerability that allows unauthenticated attackers to hijack reset tokens by forging the HTTP Host header\. Attackers can submit the admin forgot\-password form with a victim's email so the reset link points to their host, capturing the token to take over accounts\.

## リンク

- [NVD CVE\-2026\-162062](<https://nvd.nist.gov/vuln/detail/CVE-2026-162062>)
- [修正 \(github\.com\)](<https://github.com/krayin/laravel-crm/commit/0720e707dbb8126e8964a77ebf359986cf1b7192>)
- [github\.com](<https://github.com/krayin/laravel-crm/blob/v2.2.8/packages/Webkul/Admin/src/Http/Controllers/User/ForgotPasswordController.php#L41-L50>)
- [github\.com](<https://github.com/krayin/laravel-crm/blob/v2.2.8/packages/Webkul/Admin/src/Resources/views/emails/users/forget-password.blade.php#L11-L13>)
- [github\.com](<https://github.com/krayin/laravel-crm/releases/tag/v2.2.9>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/krayin-crm-before-2.2.9-password-reset-poisoning-via-host-header>)
