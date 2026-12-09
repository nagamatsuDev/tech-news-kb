---
{
  "uuid": "fbb5343a-eacf-4ef8-823c-fef5e183bc00",
  "ids": [
    "CVE-2026-123454"
  ],
  "title": "Fortra DCS for Windows uses default Windows credentials when polling administrator-configured ConfigFileURI locations for configuration u...",
  "summary": "Fortra DCS for Windows uses default Windows credentials when polling administrator-configured ConfigFileURI locations for configuration updates. When a configuration source is configured as an untrusted or plaintext HTTP endpoint, the Enterprise Client Service running as LocalSystem may automatically authenticate to the remote system. An attacker controlling or intercepting the endpoint can obtain machine-account NetNTLM authentication and potentially relay it to other services where relay protections are not enforced.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:L/A:N",
  "os": [
    "Windows"
  ],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-123454",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-123454"
    },
    {
      "kind": "reference",
      "url": "https://fortra.com/security/advisories/product-security/fi-2026-035",
      "host": "fortra.com",
      "label": "fortra.com"
    }
  ],
  "publishedAt": "2026-12-08T23:17:56.660Z",
  "updatedAt": "2026-12-08T23:17:56.660Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W50"
}
---

# Fortra DCS for Windows uses default Windows credentials when polling administrator\-configured ConfigFileURI locations for configuration u\.\.\.

- **ID**: CVE\-2026\-123454
- **危険度**: High（重要） (CVSS 7.5)
- **OS**: Windows
- **公開**: 2026-12-08

## 原文

Fortra DCS for Windows uses default Windows credentials when polling administrator\-configured ConfigFileURI locations for configuration updates\. When a configuration source is configured as an untrusted or plaintext HTTP endpoint, the Enterprise Client Service running as LocalSystem may automatically authenticate to the remote system\. An attacker controlling or intercepting the endpoint can obtain machine\-account NetNTLM authentication and potentially relay it to other services where relay protections are not enforced\.

## リンク

- [NVD CVE\-2026\-123454](<https://nvd.nist.gov/vuln/detail/CVE-2026-123454>)
- [fortra\.com](<https://fortra.com/security/advisories/product-security/fi-2026-035>)
