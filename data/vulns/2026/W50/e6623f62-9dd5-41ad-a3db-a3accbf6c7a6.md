---
{
  "uuid": "e6623f62-9dd5-41ad-a3db-a3accbf6c7a6",
  "ids": [
    "CVE-2026-132192"
  ],
  "title": "In Adtran's SmartOS (from version 10.8.4.1 to 26.6.10.1), multiple JSON-RPC methods for the admin panel that take user-supplied parameter...",
  "summary": "In Adtran's SmartOS (from version 10.8.4.1 to 26.6.10.1), multiple JSON-RPC methods for the admin panel that take user-supplied parameters are vulnerable to OS command injection, allowing attackers with access to the admin, support or ISP subscriber accounts to run arbitrary commands as root. The root cause of this vulnerability is user-supplied parameters being passed to the juci.shell() helper function, which relies on a regex denylist to escape shell metacharacters.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.2,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-132192",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-132192"
    },
    {
      "kind": "reference",
      "url": "https://daumega.github.io/reader.html?file=writeups%2F202612_cve-2026-132192.txt",
      "host": "daumega.github.io",
      "label": "daumega.github.io"
    },
    {
      "kind": "reference",
      "url": "https://github.com/rileytheriault/smartos-vulnerabilities",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://kb.cert.org/vuls/id/368168",
      "host": "kb.cert.org",
      "label": "kb.cert.org"
    },
    {
      "kind": "reference",
      "url": "https://www.kb.cert.org/vuls/id/368168",
      "host": "www.kb.cert.org",
      "label": "www.kb.cert.org"
    }
  ],
  "publishedAt": "2026-12-07T16:18:01.603Z",
  "updatedAt": "2026-12-15T17:17:49.413Z",
  "firstSeenAt": "2026-12-11T11:54:48.920Z",
  "week": "2026-W50"
}
---

# In Adtran's SmartOS \(from version 10\.8\.4\.1 to 26\.6\.10\.1\), multiple JSON\-RPC methods for the admin panel that take user\-supplied parameter\.\.\.

- **ID**: CVE\-2026\-132192
- **危険度**: High（重要） (CVSS 7.2)
- **公開**: 2026-12-07

## 原文

In Adtran's SmartOS \(from version 10\.8\.4\.1 to 26\.6\.10\.1\), multiple JSON\-RPC methods for the admin panel that take user\-supplied parameters are vulnerable to OS command injection, allowing attackers with access to the admin, support or ISP subscriber accounts to run arbitrary commands as root\. The root cause of this vulnerability is user\-supplied parameters being passed to the juci\.shell\(\) helper function, which relies on a regex denylist to escape shell metacharacters\.

## リンク

- [NVD CVE\-2026\-132192](<https://nvd.nist.gov/vuln/detail/CVE-2026-132192>)
- [daumega\.github\.io](<https://daumega.github.io/reader.html?file=writeups%2F202612_cve-2026-132192.txt>)
- [github\.com](<https://github.com/rileytheriault/smartos-vulnerabilities>)
- [kb\.cert\.org](<https://kb.cert.org/vuls/id/368168>)
- [www\.kb\.cert\.org](<https://www.kb.cert.org/vuls/id/368168>)
