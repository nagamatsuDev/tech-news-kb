---
{
  "uuid": "55be012a-e69d-4ad5-a8bb-ceaa4abce4a3",
  "ids": [
    "CVE-2026-84976"
  ],
  "title": "Hestia Control Panel is a lightweight and powerful control panel for the modern web.",
  "summary": "Hestia Control Panel is a lightweight and powerful control panel for the modern web. From 1.9.0 until 1.9.6, when the web terminal is enabled, an unauthenticated attacker can place a user|s: serialized field marker in an HTTP header that web/inc/main.php stores in the user_combined_ip value under /usr/local/hestia/data/sessions/. src/deb/web-terminal/server.js parses the same session file with plain string splitting rather than PHP serialization semantics and does not require an authenticated user field, so the injected marker can be interpreted as the root username and the root-running terminal service can spawn a root shell. This issue is fixed in version 1.9.6.",
  "titleJa": "Hestia Control Panelは、現代のWeb用の軽量で強力なコントロールパネルです。",
  "summaryJa": "Hestia Control Panelは、現代のWeb用の軽量で強力なコントロールパネルです。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "kind": "vendor",
      "url": "https://github.com/hestiacp/hestiacp/security/advisories/GHSA-gh6f-9gpr-x9m2",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-84976",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-84976"
    },
    {
      "kind": "patch",
      "url": "https://github.com/hestiacp/hestiacp/commit/13aede323df9f1aa8b4142be38ad3658f030dd1b",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/hestiacp/hestiacp/pull/5244",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/hestiacp/hestiacp/releases/tag/1.9.6",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-11T21:20:50.547Z",
  "updatedAt": "2026-12-11T21:20:50.953Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# Hestia Control Panelは、現代のWeb用の軽量で強力なコントロールパネルです。

- **ID**: CVE\-2026\-84976
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: PHP
- **公開**: 2026-12-11

## 概要（機械翻訳）

Hestia Control Panelは、現代のWeb用の軽量で強力なコントロールパネルです。

## 原文

Hestia Control Panel is a lightweight and powerful control panel for the modern web\. From 1\.9\.0 until 1\.9\.6, when the web terminal is enabled, an unauthenticated attacker can place a user\|s\: serialized field marker in an HTTP header that web/inc/main\.php stores in the user\_combined\_ip value under /usr/local/hestia/data/sessions/\. src/deb/web\-terminal/server\.js parses the same session file with plain string splitting rather than PHP serialization semantics and does not require an authenticated user field, so the injected marker can be interpreted as the root username and the root\-running terminal service can spawn a root shell\. This issue is fixed in version 1\.9\.6\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/hestiacp/hestiacp/security/advisories/GHSA-gh6f-9gpr-x9m2>)
- [NVD CVE\-2026\-84976](<https://nvd.nist.gov/vuln/detail/CVE-2026-84976>)
- [修正 \(github\.com\)](<https://github.com/hestiacp/hestiacp/commit/13aede323df9f1aa8b4142be38ad3658f030dd1b>)
- [修正 \(github\.com\)](<https://github.com/hestiacp/hestiacp/pull/5244>)
- [github\.com](<https://github.com/hestiacp/hestiacp/releases/tag/1.9.6>)
