---
{
  "uuid": "84befa48-b3eb-4d9c-9bc2-1eee6e4a3d53",
  "ids": [
    "CVE-2026-159425"
  ],
  "title": "Certimate before 0.4.41 contains an improper certificate validation vulnerability in bizUploadNodeExecutor.Execute() that disables TLS ve...",
  "summary": "Certimate before 0.4.41 contains an improper certificate validation vulnerability in bizUploadNodeExecutor.Execute() that disables TLS verification when Upload workflow nodes download certificates and private keys from URLs. Man-in-the-middle attackers can present any certificate to read downloaded private keys or substitute attacker-chosen certificates and keys that Certimate stores and deploys.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159425",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-159425"
    },
    {
      "kind": "patch",
      "url": "https://github.com/certimate-go/certimate/commit/681ac86fea960071e542bb01da47d2c918a05227",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/certimate-go/certimate/blob/v0.4.40/internal/workflow/engine/executor_bizupload.go#L111-L128",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/certimate-go/certimate/releases/tag/v0.4.41",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/certimate-before-0.4.41-improper-certificate-validation-in-upload-node-url-download",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-24T14:19:37.633Z",
  "updatedAt": "2026-12-24T19:18:28.693Z",
  "firstSeenAt": "2026-12-25T02:53:11.845Z",
  "week": "2026-W52"
}
---

# Certimate before 0\.4\.41 contains an improper certificate validation vulnerability in bizUploadNodeExecutor\.Execute\(\) that disables TLS ve\.\.\.

- **ID**: CVE\-2026\-159425
- **危険度**: High（重要） (CVSS 7.4)
- **公開**: 2026-12-24

## 原文

Certimate before 0\.4\.41 contains an improper certificate validation vulnerability in bizUploadNodeExecutor\.Execute\(\) that disables TLS verification when Upload workflow nodes download certificates and private keys from URLs\. Man\-in\-the\-middle attackers can present any certificate to read downloaded private keys or substitute attacker\-chosen certificates and keys that Certimate stores and deploys\.

## リンク

- [NVD CVE\-2026\-159425](<https://nvd.nist.gov/vuln/detail/CVE-2026-159425>)
- [修正 \(github\.com\)](<https://github.com/certimate-go/certimate/commit/681ac86fea960071e542bb01da47d2c918a05227>)
- [github\.com](<https://github.com/certimate-go/certimate/blob/v0.4.40/internal/workflow/engine/executor_bizupload.go#L111-L128>)
- [github\.com](<https://github.com/certimate-go/certimate/releases/tag/v0.4.41>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/certimate-before-0.4.41-improper-certificate-validation-in-upload-node-url-download>)
