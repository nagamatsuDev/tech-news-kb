---
{
  "uuid": "6ec6dd61-2da9-4c42-b4eb-e9bd45eeff2d",
  "ids": [
    "CVE-2026-160891"
  ],
  "title": "RouteDNS before 1.0.6 contains an improper certificate hostname verification vulnerability in NewDTLSClient() in dtlsclient.go that sets ...",
  "summary": "RouteDNS before 1.0.6 contains an improper certificate hostname verification vulnerability in NewDTLSClient() in dtlsclient.go that sets the DTLS ServerName only when a bootstrap address is configured. Man-in-the-middle attackers holding any trusted CA-signed certificate can impersonate DNS-over-DTLS resolvers lacking bootstrap-address to read DNS queries and forge responses.",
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
      "kind": "vendor",
      "url": "https://github.com/folbricht/routedns/security/advisories/GHSA-x65j-4fx6-g975",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160891",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160891"
    },
    {
      "kind": "patch",
      "url": "https://github.com/folbricht/routedns/commit/8f1eefdaaa8e195c5a4c19e916adaffc821ee4ee",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/folbricht/routedns/blob/v1.0.5/dtlsclient.go#L64-L76",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/folbricht/routedns/releases/tag/v1.0.6",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/routedns-before-1.0.6-improper-hostname-verification-in-dtls-client",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-28T16:20:04.127Z",
  "updatedAt": "2026-12-28T21:18:24.757Z",
  "firstSeenAt": "2026-12-29T04:33:02.648Z",
  "week": "2026-W53"
}
---

# RouteDNS before 1\.0\.6 contains an improper certificate hostname verification vulnerability in NewDTLSClient\(\) in dtlsclient\.go that sets \.\.\.

- **ID**: CVE\-2026\-160891
- **危険度**: High（重要） (CVSS 7.4)
- **公開**: 2026-12-28

## 原文

RouteDNS before 1\.0\.6 contains an improper certificate hostname verification vulnerability in NewDTLSClient\(\) in dtlsclient\.go that sets the DTLS ServerName only when a bootstrap address is configured\. Man\-in\-the\-middle attackers holding any trusted CA\-signed certificate can impersonate DNS\-over\-DTLS resolvers lacking bootstrap\-address to read DNS queries and forge responses\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/folbricht/routedns/security/advisories/GHSA-x65j-4fx6-g975>)
- [NVD CVE\-2026\-160891](<https://nvd.nist.gov/vuln/detail/CVE-2026-160891>)
- [修正 \(github\.com\)](<https://github.com/folbricht/routedns/commit/8f1eefdaaa8e195c5a4c19e916adaffc821ee4ee>)
- [github\.com](<https://github.com/folbricht/routedns/blob/v1.0.5/dtlsclient.go#L64-L76>)
- [github\.com](<https://github.com/folbricht/routedns/releases/tag/v1.0.6>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/routedns-before-1.0.6-improper-hostname-verification-in-dtls-client>)
