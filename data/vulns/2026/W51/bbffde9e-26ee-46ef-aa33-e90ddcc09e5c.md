---
{
  "uuid": "bbffde9e-26ee-46ef-aa33-e90ddcc09e5c",
  "ids": [
    "CVE-2026-151184"
  ],
  "title": "YurunHttp before 5.1.1 contains an improper certificate validation vulnerability in the Swoole handler that skips TLS verification for HT...",
  "summary": "YurunHttp before 5.1.1 contains an improper certificate validation vulnerability in the Swoole handler that skips TLS verification for HTTP/2 requests even when isVerifyCA is enabled. SwooleHttp2ConnectionPool::createConnection() performs the TLS handshake before ssl_verify_peer and ssl_cafile settings are applied, letting network-positioned attackers present any certificate to intercept and modify HTTP/2 traffic.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151184",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151184"
    },
    {
      "kind": "patch",
      "url": "https://github.com/Yurunsoft/YurunHttp/commit/43cde7bd9ef345330e90eec95a83005b17c9c1f4",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Yurunsoft/YurunHttp/blob/v5.1.0/src/YurunHttp/Handler/Swoole.php#L153-L162",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Yurunsoft/YurunHttp/blob/v5.1.0/src/YurunHttp/Handler/Swoole.php#L636-L650",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Yurunsoft/YurunHttp/blob/v5.1.0/src/YurunHttp/Handler/Swoole/SwooleHttp2ConnectionPool.php#L60-L74",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Yurunsoft/YurunHttp/releases/tag/v5.1.1",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/yurunhttp-before-5.1.1-improper-certificate-validation-in-swoole-http-2-requests",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-14T03:17:45.163Z",
  "updatedAt": "2026-12-17T21:55:10.300Z",
  "firstSeenAt": "2026-12-14T10:27:26.630Z",
  "week": "2026-W51"
}
---

# YurunHttp before 5\.1\.1 contains an improper certificate validation vulnerability in the Swoole handler that skips TLS verification for HT\.\.\.

- **ID**: CVE\-2026\-151184
- **危険度**: High（重要） (CVSS 7.4)
- **公開**: 2026-12-14

## 原文

YurunHttp before 5\.1\.1 contains an improper certificate validation vulnerability in the Swoole handler that skips TLS verification for HTTP/2 requests even when isVerifyCA is enabled\. SwooleHttp2ConnectionPool\:\:createConnection\(\) performs the TLS handshake before ssl\_verify\_peer and ssl\_cafile settings are applied, letting network\-positioned attackers present any certificate to intercept and modify HTTP/2 traffic\.

## リンク

- [NVD CVE\-2026\-151184](<https://nvd.nist.gov/vuln/detail/CVE-2026-151184>)
- [修正 \(github\.com\)](<https://github.com/Yurunsoft/YurunHttp/commit/43cde7bd9ef345330e90eec95a83005b17c9c1f4>)
- [github\.com](<https://github.com/Yurunsoft/YurunHttp/blob/v5.1.0/src/YurunHttp/Handler/Swoole.php#L153-L162>)
- [github\.com](<https://github.com/Yurunsoft/YurunHttp/blob/v5.1.0/src/YurunHttp/Handler/Swoole.php#L636-L650>)
- [github\.com](<https://github.com/Yurunsoft/YurunHttp/blob/v5.1.0/src/YurunHttp/Handler/Swoole/SwooleHttp2ConnectionPool.php#L60-L74>)
- [github\.com](<https://github.com/Yurunsoft/YurunHttp/releases/tag/v5.1.1>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/yurunhttp-before-5.1.1-improper-certificate-validation-in-swoole-http-2-requests>)
