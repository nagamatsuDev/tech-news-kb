---
{
  "uuid": "c5d224df-92cd-4a5c-be3c-2156dfaee6ed",
  "ids": [
    "CVE-2026-128882"
  ],
  "title": "IBM ContextForge MCP Gateway 1.0.0 through 1.1.1 could allow an authenticated attacker with a pre-existing session token to maintain unau...",
  "summary": "IBM ContextForge MCP Gateway 1.0.0 through 1.1.1 could allow an authenticated attacker with a pre-existing session token to maintain unauthorized access after a password reset. Due to insufficient session invalidation, JWTs issued prior to account recovery remain authorized until their natural expiration. A remote attacker with access to a pre-reset session could exploit this vulnerability to perform actions and mint persistent credentials under the victim's account.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.4,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-128882",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-128882"
    },
    {
      "kind": "reference",
      "url": "https://www.ibm.com/support/pages/node/7300251",
      "host": "www.ibm.com",
      "label": "www.ibm.com"
    }
  ],
  "publishedAt": "2026-12-23T20:19:34.063Z",
  "updatedAt": "2026-12-23T20:19:34.207Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# IBM ContextForge MCP Gateway 1\.0\.0 through 1\.1\.1 could allow an authenticated attacker with a pre\-existing session token to maintain unau\.\.\.

- **ID**: CVE\-2026\-128882
- **危険度**: High（重要） (CVSS 7.4)
- **公開**: 2026-12-23

## 原文

IBM ContextForge MCP Gateway 1\.0\.0 through 1\.1\.1 could allow an authenticated attacker with a pre\-existing session token to maintain unauthorized access after a password reset\. Due to insufficient session invalidation, JWTs issued prior to account recovery remain authorized until their natural expiration\. A remote attacker with access to a pre\-reset session could exploit this vulnerability to perform actions and mint persistent credentials under the victim's account\.

## リンク

- [NVD CVE\-2026\-128882](<https://nvd.nist.gov/vuln/detail/CVE-2026-128882>)
- [www\.ibm\.com](<https://www.ibm.com/support/pages/node/7300251>)
