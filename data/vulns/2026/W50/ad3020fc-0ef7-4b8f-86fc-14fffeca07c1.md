---
{
  "uuid": "ad3020fc-0ef7-4b8f-86fc-14fffeca07c1",
  "ids": [
    "CVE-2026-149023"
  ],
  "title": "h2o is an HTTP server with support for HTTP/1.x, HTTP/2 and HTTP/3.",
  "summary": "h2o is an HTTP server with support for HTTP/1.x, HTTP/2 and HTTP/3. Prior to commit 3d470653c5e836b48310157d9200df95ed2d8a88, an unauthenticated HTTP/2 client can supply Cache-Digest headers that expand into large numbers of decoded entries retained while request streams remain open. Repeated requests holding these allocations can exhaust server memory and terminate the H2O process. The decoder is reachable in the default HTTP/2 configuration, and server push need not be enabled. This issue is fixed with commit 3d470653c5e836b48310157d9200df95ed2d8a88.",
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
      "kind": "vendor",
      "url": "https://github.com/h2o/h2o/security/advisories/GHSA-48jv-5969-gjg3",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149023",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149023"
    },
    {
      "kind": "patch",
      "url": "https://github.com/h2o/h2o/commit/3d470653c5e836b48310157d9200df95ed2d8a88",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/h2o/h2o/pull/3750",
      "host": "github.com",
      "label": "修正 (github.com)"
    }
  ],
  "publishedAt": "2026-12-11T23:17:50.207Z",
  "updatedAt": "2026-12-11T23:17:50.360Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# h2o is an HTTP server with support for HTTP/1\.x, HTTP/2 and HTTP/3\.

- **ID**: CVE\-2026\-149023
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-11

## 原文

h2o is an HTTP server with support for HTTP/1\.x, HTTP/2 and HTTP/3\. Prior to commit 3d470653c5e836b48310157d9200df95ed2d8a88, an unauthenticated HTTP/2 client can supply Cache\-Digest headers that expand into large numbers of decoded entries retained while request streams remain open\. Repeated requests holding these allocations can exhaust server memory and terminate the H2O process\. The decoder is reachable in the default HTTP/2 configuration, and server push need not be enabled\. This issue is fixed with commit 3d470653c5e836b48310157d9200df95ed2d8a88\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/h2o/h2o/security/advisories/GHSA-48jv-5969-gjg3>)
- [NVD CVE\-2026\-149023](<https://nvd.nist.gov/vuln/detail/CVE-2026-149023>)
- [修正 \(github\.com\)](<https://github.com/h2o/h2o/commit/3d470653c5e836b48310157d9200df95ed2d8a88>)
- [修正 \(github\.com\)](<https://github.com/h2o/h2o/pull/3750>)
