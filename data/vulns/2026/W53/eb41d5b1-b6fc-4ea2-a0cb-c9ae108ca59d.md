---
{
  "uuid": "eb41d5b1-b6fc-4ea2-a0cb-c9ae108ca59d",
  "ids": [
    "CVE-2026-162295",
    "GHSA-g8jf-9mcc-x4f2"
  ],
  "title": "kamal-proxy has no client connection timeouts, allowing denial of service via slow or idle connections",
  "summary": "### Impact kamal-proxy is the internet-facing edge proxy for Kamal 2 deployments. Through version 0.10.1, its HTTP and HTTPS listeners (and the optional metrics listener) set no timeouts on client connections. An unauthenticated remote client that stalls while sending request headers, completing a TLS handshake, or sending a request body keeps its connection open indefinitely. Idle keep-alive connections are also never reclaimed. Enough stalled connections exhaust the proxy's memory and file descriptors, and every application behind the proxy becomes unavailable. On a typical small Kamal host,",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
  "os": [],
  "languages": [
    "Go",
    "Ruby"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "Go",
      "name": "github.com/basecamp/kamal-proxy",
      "vulnerableRange": "<= 0.10.1",
      "fixedVersion": "0.10.2"
    },
    {
      "ecosystem": "RubyGems",
      "name": "kamal",
      "vulnerableRange": ">= 2.0.0.beta1, <= 2.12.0"
    }
  ],
  "sources": [
    "nvd",
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/basecamp/kamal-proxy/security/advisories/GHSA-g8jf-9mcc-x4f2",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162295",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162295"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-g8jf-9mcc-x4f2",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-g8jf-9mcc-x4f2"
    },
    {
      "kind": "patch",
      "url": "https://github.com/basecamp/kamal-proxy/commit/7a74d702fbadbe5e6d1388010891ddbed28a32ec",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/basecamp/kamal-proxy/pull/254",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/basecamp/kamal-proxy/discussions/196",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-30T17:18:15.160Z",
  "updatedAt": "2026-12-30T22:19:14.673Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# kamal\-proxy has no client connection timeouts, allowing denial of service via slow or idle connections

- **ID**: CVE\-2026\-162295 / GHSA\-g8jf\-9mcc\-x4f2
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: Go, Ruby
- **パッケージ**: Go/github\.com/basecamp/kamal\-proxy &lt;\= 0\.10\.1 → 0\.10\.2, RubyGems/kamal &gt;\= 2\.0\.0\.beta1, &lt;\= 2\.12\.0
- **公開**: 2026-12-30

## 原文

\#\#\# Impact kamal\-proxy is the internet\-facing edge proxy for Kamal 2 deployments\. Through version 0\.10\.1, its HTTP and HTTPS listeners \(and the optional metrics listener\) set no timeouts on client connections\. An unauthenticated remote client that stalls while sending request headers, completing a TLS handshake, or sending a request body keeps its connection open indefinitely\. Idle keep\-alive connections are also never reclaimed\. Enough stalled connections exhaust the proxy's memory and file descriptors, and every application behind the proxy becomes unavailable\. On a typical small Kamal host,

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/basecamp/kamal-proxy/security/advisories/GHSA-g8jf-9mcc-x4f2>)
- [NVD CVE\-2026\-162295](<https://nvd.nist.gov/vuln/detail/CVE-2026-162295>)
- [GitHub Advisory GHSA\-g8jf\-9mcc\-x4f2](<https://github.com/advisories/GHSA-g8jf-9mcc-x4f2>)
- [修正 \(github\.com\)](<https://github.com/basecamp/kamal-proxy/commit/7a74d702fbadbe5e6d1388010891ddbed28a32ec>)
- [修正 \(github\.com\)](<https://github.com/basecamp/kamal-proxy/pull/254>)
- [github\.com](<https://github.com/basecamp/kamal-proxy/discussions/196>)
