---
{
  "uuid": "efba3bbe-988b-422e-acab-cbc3eb1d444c",
  "ids": [
    "CVE-2026-160861"
  ],
  "title": "Baihu Panel 1.1.17 before 1.8.2 contains a missing authentication vulnerability in TravelProxyMiddleware that allows unauthenticated atta...",
  "summary": "Baihu Panel 1.1.17 before 1.8.2 contains a missing authentication vulnerability in TravelProxyMiddleware that allows unauthenticated attackers to proxy requests to child nodes with stored admin tokens. Attackers can set the active_interconnect_node_id cookie to a known child node ID to act as administrator, managing and running its scripts and tasks.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160861",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160861"
    },
    {
      "kind": "patch",
      "url": "https://github.com/engigu/baihu-panel/commit/6ecbd7720d182b212b8dc4a29eb5102cc6abe144",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/engigu/baihu-panel/blob/v1.8.1/internal/middleware/travel_proxy.go#L23-L45",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/engigu/baihu-panel/blob/v1.8.1/internal/middleware/travel_proxy.go#L93-L104",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/engigu/baihu-panel/blob/v1.8.1/internal/router/router.go#L50",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/engigu/baihu-panel/releases/tag/v1.8.2",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/baihu-panel-1.1.17-before-1.8.2-missing-authentication-via-travelproxymiddleware",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-28T16:19:57.873Z",
  "updatedAt": "2026-12-28T21:18:23.007Z",
  "firstSeenAt": "2026-12-29T04:33:02.648Z",
  "week": "2026-W53"
}
---

# Baihu Panel 1\.1\.17 before 1\.8\.2 contains a missing authentication vulnerability in TravelProxyMiddleware that allows unauthenticated atta\.\.\.

- **ID**: CVE\-2026\-160861
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-28

## 原文

Baihu Panel 1\.1\.17 before 1\.8\.2 contains a missing authentication vulnerability in TravelProxyMiddleware that allows unauthenticated attackers to proxy requests to child nodes with stored admin tokens\. Attackers can set the active\_interconnect\_node\_id cookie to a known child node ID to act as administrator, managing and running its scripts and tasks\.

## リンク

- [NVD CVE\-2026\-160861](<https://nvd.nist.gov/vuln/detail/CVE-2026-160861>)
- [修正 \(github\.com\)](<https://github.com/engigu/baihu-panel/commit/6ecbd7720d182b212b8dc4a29eb5102cc6abe144>)
- [github\.com](<https://github.com/engigu/baihu-panel/blob/v1.8.1/internal/middleware/travel_proxy.go#L23-L45>)
- [github\.com](<https://github.com/engigu/baihu-panel/blob/v1.8.1/internal/middleware/travel_proxy.go#L93-L104>)
- [github\.com](<https://github.com/engigu/baihu-panel/blob/v1.8.1/internal/router/router.go#L50>)
- [github\.com](<https://github.com/engigu/baihu-panel/releases/tag/v1.8.2>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/baihu-panel-1.1.17-before-1.8.2-missing-authentication-via-travelproxymiddleware>)
