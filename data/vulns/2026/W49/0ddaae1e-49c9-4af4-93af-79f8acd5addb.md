---
{
  "uuid": "0ddaae1e-49c9-4af4-93af-79f8acd5addb",
  "ids": [
    "CVE-2026-128877"
  ],
  "title": "IBM Langflow OSS 1.0.0 through 1.13.0 agentic MCP endpoint uses an internal client to send requests to the server's own API, and this cli...",
  "summary": "IBM Langflow OSS 1.0.0 through 1.13.0 agentic MCP endpoint uses an internal client to send requests to the server's own API, and this client is intended to contact only the server itself. The destination address was derived from the Host header supplied by the requester, and no list of trusted host names was enforced. An authenticated attacker could set this header to a host under the attacker's control, which could cause the server to send requests to internal services or to the attacker's host. These requests carried authentication headers and operator-configured environment secrets, which could be disclosed to the attacker. This could also allow reconnaissance of internal network services.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:L/A:N",
  "os": [],
  "languages": [],
  "products": [
    "langflow langflow"
  ],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://www.ibm.com/support/pages/node/7297616",
      "host": "www.ibm.com",
      "label": "ベンダー発表 (www.ibm.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-128877",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-128877"
    }
  ],
  "publishedAt": "2026-12-03T03:18:43.697Z",
  "updatedAt": "2026-12-07T14:52:59.077Z",
  "firstSeenAt": "2026-12-03T21:58:32.658Z",
  "week": "2026-W49"
}
---

# IBM Langflow OSS 1\.0\.0 through 1\.13\.0 agentic MCP endpoint uses an internal client to send requests to the server's own API, and this cli\.\.\.

- **ID**: CVE\-2026\-128877
- **危険度**: High（重要） (CVSS 8.5)
- **公開**: 2026-12-03

## 原文

IBM Langflow OSS 1\.0\.0 through 1\.13\.0 agentic MCP endpoint uses an internal client to send requests to the server's own API, and this client is intended to contact only the server itself\. The destination address was derived from the Host header supplied by the requester, and no list of trusted host names was enforced\. An authenticated attacker could set this header to a host under the attacker's control, which could cause the server to send requests to internal services or to the attacker's host\. These requests carried authentication headers and operator\-configured environment secrets, which could be disclosed to the attacker\. This could also allow reconnaissance of internal network services\.

## リンク

- [ベンダー発表 \(www\.ibm\.com\)](<https://www.ibm.com/support/pages/node/7297616>)
- [NVD CVE\-2026\-128877](<https://nvd.nist.gov/vuln/detail/CVE-2026-128877>)
