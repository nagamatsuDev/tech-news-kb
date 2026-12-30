---
{
  "uuid": "4ba842f7-3e7a-44c2-b0ce-41ae64fdadec",
  "ids": [
    "CVE-2026-155691"
  ],
  "title": "In proxygen prior to v2026.12.28.00, insufficient limits on retained transaction state in the non-coroutine HTTP/2 server session impleme...",
  "summary": "In proxygen prior to v2026.12.28.00, insufficient limits on retained transaction state in the non-coroutine HTTP/2 server session implementation (HTTPSession) allowed a remote client to exhaust server resources when an application completed a response before receiving the full request body. A client could keep such requests incomplete while opening additional streams, causing the server to retain transaction state beyond what its normal concurrent-stream limit bounds allowed. Repeating this pattern could consume excessive memory and processing resources and cause denial of service. Exploitability depends on application behavior and whether incomplete requests are reset.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-155691",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-155691"
    },
    {
      "kind": "reference",
      "url": "https://www.facebook.com/security/advisories/cve-2026-155691",
      "host": "www.facebook.com",
      "label": "www.facebook.com"
    }
  ],
  "publishedAt": "2026-12-29T12:19:04.547Z",
  "updatedAt": "2026-12-29T15:18:13.767Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# In proxygen prior to v2026\.12\.28\.00, insufficient limits on retained transaction state in the non\-coroutine HTTP/2 server session impleme\.\.\.

- **ID**: CVE\-2026\-155691
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-29

## 原文

In proxygen prior to v2026\.12\.28\.00, insufficient limits on retained transaction state in the non\-coroutine HTTP/2 server session implementation \(HTTPSession\) allowed a remote client to exhaust server resources when an application completed a response before receiving the full request body\. A client could keep such requests incomplete while opening additional streams, causing the server to retain transaction state beyond what its normal concurrent\-stream limit bounds allowed\. Repeating this pattern could consume excessive memory and processing resources and cause denial of service\. Exploitability depends on application behavior and whether incomplete requests are reset\.

## リンク

- [NVD CVE\-2026\-155691](<https://nvd.nist.gov/vuln/detail/CVE-2026-155691>)
- [www\.facebook\.com](<https://www.facebook.com/security/advisories/cve-2026-155691>)
