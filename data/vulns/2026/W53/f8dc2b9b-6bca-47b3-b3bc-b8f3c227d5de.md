---
{
  "uuid": "f8dc2b9b-6bca-47b3-b3bc-b8f3c227d5de",
  "ids": [
    "CVE-2026-162147"
  ],
  "title": "Needle before 2.9.2, 3.0.0 before 3.5.3, and 4.0.0 before 4.0.1 contains an uncaught exception in the send_request() response handler in ...",
  "summary": "Needle before 2.9.2, 3.0.0 before 3.5.3, and 4.0.0 before 4.0.1 contains an uncaught exception in the send_request() response handler in lib/needle.js. Malicious servers can return redirects with invalid Location headers, https redirects with custom http.Agent, or crafted 401 Digest challenges to crash the Node.js process.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/tomas/needle/security/advisories/GHSA-44cv-3grx-wh7f",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162147",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162147"
    },
    {
      "kind": "patch",
      "url": "https://github.com/tomas/needle/commit/0c06ef374dd2a75d0a2f82e8a8201b5e14859698",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/tomas/needle/commit/ab82c746eba011e243773b1b5e65c8e342e588e3",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/tomas/needle/commit/f9ca8292bf2887c7f8eff9e5a1a49920b8151efc",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/tomas/needle/blob/v3.5.2/lib/needle.js#L548-L662",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/needle-before-2.9.2-3.5.3-and-4.0.1-denial-of-service-via-uncaught-exception",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-29T22:19:33.043Z",
  "updatedAt": "2026-12-29T22:19:33.043Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# Needle before 2\.9\.2, 3\.0\.0 before 3\.5\.3, and 4\.0\.0 before 4\.0\.1 contains an uncaught exception in the send\_request\(\) response handler in \.\.\.

- **ID**: CVE\-2026\-162147
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: JavaScript/TypeScript
- **公開**: 2026-12-29

## 原文

Needle before 2\.9\.2, 3\.0\.0 before 3\.5\.3, and 4\.0\.0 before 4\.0\.1 contains an uncaught exception in the send\_request\(\) response handler in lib/needle\.js\. Malicious servers can return redirects with invalid Location headers, https redirects with custom http\.Agent, or crafted 401 Digest challenges to crash the Node\.js process\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/tomas/needle/security/advisories/GHSA-44cv-3grx-wh7f>)
- [NVD CVE\-2026\-162147](<https://nvd.nist.gov/vuln/detail/CVE-2026-162147>)
- [修正 \(github\.com\)](<https://github.com/tomas/needle/commit/0c06ef374dd2a75d0a2f82e8a8201b5e14859698>)
- [修正 \(github\.com\)](<https://github.com/tomas/needle/commit/ab82c746eba011e243773b1b5e65c8e342e588e3>)
- [修正 \(github\.com\)](<https://github.com/tomas/needle/commit/f9ca8292bf2887c7f8eff9e5a1a49920b8151efc>)
- [github\.com](<https://github.com/tomas/needle/blob/v3.5.2/lib/needle.js#L548-L662>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/needle-before-2.9.2-3.5.3-and-4.0.1-denial-of-service-via-uncaught-exception>)
