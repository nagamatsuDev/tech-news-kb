---
{
  "uuid": "cb673a5e-89dc-439d-9a5a-eb6ceac5a7ce",
  "ids": [
    "CVE-2026-158241"
  ],
  "title": "Alerta 6.0.0 before 9.1.2 contains a weak password recovery vulnerability that allows unauthenticated attackers to poison reset links by ...",
  "summary": "Alerta 6.0.0 before 9.1.2 contains a weak password recovery vulnerability that allows unauthenticated attackers to poison reset links by supplying a forged Referer header to POST /auth/forgot. Attackers can make send_password_reset() embed a valid reset token in a link to an attacker-controlled host, capturing it when the victim clicks to take over accounts including administrators.",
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
      "kind": "vendor",
      "url": "https://github.com/alerta/alerta/security/advisories/GHSA-359x-2985-9wrq",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-158241",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-158241"
    },
    {
      "kind": "patch",
      "url": "https://github.com/alerta/alerta/commit/18e05e50fa39d892774a3d000e192f07aa41c00b",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/alerta/alerta/blob/v9.1.1/alerta/auth/basic.py#L127-L145",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/alerta/alerta/blob/v9.1.1/alerta/auth/utils.py#L76-L102",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/alerta/alerta/releases/tag/v9.1.2",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/alerta-6.0.0-before-9.1.2-weak-password-recovery-via-referer-header",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-22T23:18:30.630Z",
  "updatedAt": "2026-12-22T23:18:30.630Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# Alerta 6\.0\.0 before 9\.1\.2 contains a weak password recovery vulnerability that allows unauthenticated attackers to poison reset links by \.\.\.

- **ID**: CVE\-2026\-158241
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-22

## 原文

Alerta 6\.0\.0 before 9\.1\.2 contains a weak password recovery vulnerability that allows unauthenticated attackers to poison reset links by supplying a forged Referer header to POST /auth/forgot\. Attackers can make send\_password\_reset\(\) embed a valid reset token in a link to an attacker\-controlled host, capturing it when the victim clicks to take over accounts including administrators\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/alerta/alerta/security/advisories/GHSA-359x-2985-9wrq>)
- [NVD CVE\-2026\-158241](<https://nvd.nist.gov/vuln/detail/CVE-2026-158241>)
- [修正 \(github\.com\)](<https://github.com/alerta/alerta/commit/18e05e50fa39d892774a3d000e192f07aa41c00b>)
- [github\.com](<https://github.com/alerta/alerta/blob/v9.1.1/alerta/auth/basic.py#L127-L145>)
- [github\.com](<https://github.com/alerta/alerta/blob/v9.1.1/alerta/auth/utils.py#L76-L102>)
- [github\.com](<https://github.com/alerta/alerta/releases/tag/v9.1.2>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/alerta-6.0.0-before-9.1.2-weak-password-recovery-via-referer-header>)
