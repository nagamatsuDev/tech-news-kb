---
{
  "uuid": "23dbd4ea-dafa-4601-bc7e-0cfdd350f91d",
  "ids": [
    "CVE-2026-151902"
  ],
  "title": "CountBot through 1.1.0 contains an authentication bypass vulnerability in RemoteAuthMiddleware.dispatch() that allows remote attackers to...",
  "summary": "CountBot through 1.1.0 contains an authentication bypass vulnerability in RemoteAuthMiddleware.dispatch() that allows remote attackers to act as local administrator by exploiting loopback trust without Host or Origin validation. Attackers can lure users to a DNS-rebound page and POST a stdio MCP server configuration to /api/mcp/test, bypassing the McpConfigValidator blocklist to execute commands as the user.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151902",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151902"
    },
    {
      "kind": "patch",
      "url": "https://github.com/countbot-ai/CountBot/commit/26e680d90dd50a112121a4733cf964399100d3ce",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/countbot-ai/CountBot/commit/2ef3dac0a0b8a0f1f06442902c5f86c29ae6b9b0",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/countbot-ai/CountBot/blob/v1.1.0/backend/api/mcp.py#L204-L218",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/countbot-ai/CountBot/blob/v1.1.0/backend/modules/auth/middleware.py#L148-L152",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/countbot-ai/CountBot/blob/v1.1.0/backend/modules/multiuser/permissions.py#L74-L84",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/countbot-ai/CountBot/issues/158",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/countbot-through-1.1.0-authentication-bypass-via-dns-rebinding-leading-to-rce",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-14T23:18:05.487Z",
  "updatedAt": "2026-12-17T21:55:10.300Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# CountBot through 1\.1\.0 contains an authentication bypass vulnerability in RemoteAuthMiddleware\.dispatch\(\) that allows remote attackers to\.\.\.

- **ID**: CVE\-2026\-151902
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-14

## 原文

CountBot through 1\.1\.0 contains an authentication bypass vulnerability in RemoteAuthMiddleware\.dispatch\(\) that allows remote attackers to act as local administrator by exploiting loopback trust without Host or Origin validation\. Attackers can lure users to a DNS\-rebound page and POST a stdio MCP server configuration to /api/mcp/test, bypassing the McpConfigValidator blocklist to execute commands as the user\.

## リンク

- [NVD CVE\-2026\-151902](<https://nvd.nist.gov/vuln/detail/CVE-2026-151902>)
- [修正 \(github\.com\)](<https://github.com/countbot-ai/CountBot/commit/26e680d90dd50a112121a4733cf964399100d3ce>)
- [修正 \(github\.com\)](<https://github.com/countbot-ai/CountBot/commit/2ef3dac0a0b8a0f1f06442902c5f86c29ae6b9b0>)
- [github\.com](<https://github.com/countbot-ai/CountBot/blob/v1.1.0/backend/api/mcp.py#L204-L218>)
- [github\.com](<https://github.com/countbot-ai/CountBot/blob/v1.1.0/backend/modules/auth/middleware.py#L148-L152>)
- [github\.com](<https://github.com/countbot-ai/CountBot/blob/v1.1.0/backend/modules/multiuser/permissions.py#L74-L84>)
- [github\.com](<https://github.com/countbot-ai/CountBot/issues/158>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/countbot-through-1.1.0-authentication-bypass-via-dns-rebinding-leading-to-rce>)
