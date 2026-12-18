---
{
  "uuid": "3ed23840-9cb7-4a3d-a2fe-f4db621dcbba",
  "ids": [
    "CVE-2026-151927"
  ],
  "title": "BaaRai ARTEX before 0.7.1 runs the agent command executor as root in the server's container and PID namespace, allowing agent shell code ...",
  "summary": "BaaRai ARTEX before 0.7.1 runs the agent command executor as root in the server's container and PID namespace, allowing agent shell code to read server secrets and signing keys. Attackers achieving shell execution through prompt injection can read /proc/<server-pid>/environ and /app/keys to recover database credentials, LLM API keys, and JWT signing keys for console session forgery.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N",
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
      "url": "https://github.com/BaaRai/ARTEX/security/advisories/GHSA-prm8-vw2v-wjwh",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151927",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151927"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/baarai-artex-before-0.7.1-secret-exposure-via-agent-shell-proc-environ-read",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-14T22:19:27.947Z",
  "updatedAt": "2026-12-17T20:18:26.823Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# BaaRai ARTEX before 0\.7\.1 runs the agent command executor as root in the server's container and PID namespace, allowing agent shell code \.\.\.

- **ID**: CVE\-2026\-151927
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-14

## 原文

BaaRai ARTEX before 0\.7\.1 runs the agent command executor as root in the server's container and PID namespace, allowing agent shell code to read server secrets and signing keys\. Attackers achieving shell execution through prompt injection can read /proc/&lt;server\-pid&gt;/environ and /app/keys to recover database credentials, LLM API keys, and JWT signing keys for console session forgery\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/BaaRai/ARTEX/security/advisories/GHSA-prm8-vw2v-wjwh>)
- [NVD CVE\-2026\-151927](<https://nvd.nist.gov/vuln/detail/CVE-2026-151927>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/baarai-artex-before-0.7.1-secret-exposure-via-agent-shell-proc-environ-read>)
