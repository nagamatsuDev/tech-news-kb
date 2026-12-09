---
{
  "uuid": "9dcbd0ab-d470-4c7f-a53f-fb5c53cce6a1",
  "ids": [
    "CVE-2026-135265"
  ],
  "title": "HashiCorp Consul Community Edition and Consul Enterprise up to 2.1.0 are vulnerable to a denial of service in the server RPC transaction ...",
  "summary": "HashiCorp Consul Community Edition and Consul Enterprise up to 2.1.0 are vulnerable to a denial of service in the server RPC transaction endpoint that may allow a malformed transaction request to crash Consul servers. The endpoint also did not consistently enforce ACL authorization for every operation type it accepts. This vulnerability (CVE-2026-135265) is fixed in Consul Community Edition 2.1.1 and Consul Enterprise 2.1.1 and 1.21.20.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135265",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-135265"
    },
    {
      "kind": "reference",
      "url": "https://discuss.hashicorp.com/t/hcsec-2026-61-consul-vulnerable-to-denial-of-service-in-server-rpc-transaction-endpoint/78816",
      "host": "discuss.hashicorp.com",
      "label": "discuss.hashicorp.com"
    }
  ],
  "publishedAt": "2026-12-02T23:18:32.427Z",
  "updatedAt": "2026-12-08T19:17:57.033Z",
  "firstSeenAt": "2026-12-03T21:58:32.658Z",
  "week": "2026-W49"
}
---

# HashiCorp Consul Community Edition and Consul Enterprise up to 2\.1\.0 are vulnerable to a denial of service in the server RPC transaction \.\.\.

- **ID**: CVE\-2026\-135265
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-02

## 原文

HashiCorp Consul Community Edition and Consul Enterprise up to 2\.1\.0 are vulnerable to a denial of service in the server RPC transaction endpoint that may allow a malformed transaction request to crash Consul servers\. The endpoint also did not consistently enforce ACL authorization for every operation type it accepts\. This vulnerability \(CVE\-2026\-135265\) is fixed in Consul Community Edition 2\.1\.1 and Consul Enterprise 2\.1\.1 and 1\.21\.20\.

## リンク

- [NVD CVE\-2026\-135265](<https://nvd.nist.gov/vuln/detail/CVE-2026-135265>)
- [discuss\.hashicorp\.com](<https://discuss.hashicorp.com/t/hcsec-2026-61-consul-vulnerable-to-denial-of-service-in-server-rpc-transaction-endpoint/78816>)
