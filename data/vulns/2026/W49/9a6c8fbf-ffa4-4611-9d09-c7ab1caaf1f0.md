---
{
  "uuid": "9a6c8fbf-ffa4-4611-9d09-c7ab1caaf1f0",
  "ids": [
    "CVE-2026-145600"
  ],
  "title": "SiYuan before 3.8.12 contains an OAuth mix-up vulnerability in the MCP OAuth callback route that accepts state-valid authorization respon...",
  "summary": "SiYuan before 3.8.12 contains an OAuth mix-up vulnerability in the MCP OAuth callback route that accepts state-valid authorization responses lacking the iss parameter despite metadata advertising issuer-response support. Malicious MCP operators can cross-wire authorization-server metadata so the honest issuer's code and PKCE verifier are sent to an attacker-controlled token endpoint, potentially obtaining tokens for user-approved scopes.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:C/C:H/I:H/A:N",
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
      "url": "https://github.com/siyuan-note/siyuan/security/advisories/GHSA-gh54-3mj7-84w5",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145600",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-145600"
    },
    {
      "kind": "patch",
      "url": "https://github.com/siyuan-note/siyuan/commit/3083e41061f7260ce286a90cb3f83b83defd7c74",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/siyuan-before-3.8.12-mcp-oauth-mix-up-via-issuer-less-authorization-responses",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-06T01:18:14.013Z",
  "updatedAt": "2026-12-07T16:18:04.727Z",
  "firstSeenAt": "2026-12-06T03:40:46.250Z",
  "week": "2026-W49"
}
---

# SiYuan before 3\.8\.12 contains an OAuth mix\-up vulnerability in the MCP OAuth callback route that accepts state\-valid authorization respon\.\.\.

- **ID**: CVE\-2026\-145600
- **危険度**: High（重要） (CVSS 8.0)
- **公開**: 2026-12-06

## 原文

SiYuan before 3\.8\.12 contains an OAuth mix\-up vulnerability in the MCP OAuth callback route that accepts state\-valid authorization responses lacking the iss parameter despite metadata advertising issuer\-response support\. Malicious MCP operators can cross\-wire authorization\-server metadata so the honest issuer's code and PKCE verifier are sent to an attacker\-controlled token endpoint, potentially obtaining tokens for user\-approved scopes\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/siyuan-note/siyuan/security/advisories/GHSA-gh54-3mj7-84w5>)
- [NVD CVE\-2026\-145600](<https://nvd.nist.gov/vuln/detail/CVE-2026-145600>)
- [修正 \(github\.com\)](<https://github.com/siyuan-note/siyuan/commit/3083e41061f7260ce286a90cb3f83b83defd7c74>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/siyuan-before-3.8.12-mcp-oauth-mix-up-via-issuer-less-authorization-responses>)
