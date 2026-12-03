---
{
  "uuid": "dd6be03d-41b6-44bd-9ed3-1edeab76af16",
  "ids": [
    "CVE-2026-142549",
    "GHSA-pfgx-7g34-46fm"
  ],
  "title": "JWTKit: X.509 validation time controlled by unauthenticated JWT payload (certificate expiration bypass)",
  "summary": "### Summary X5CVerifier.verifyJWS() decodes ValidationTimePayload.signedDate before verifying the JWS signature and uses it as fixedExpiryValidationTime during X.509 certificate validation. Since signedDate originates from an unauthenticated payload, an attacker can backdate certificate validation and bypass certificate expiration if they possess the private key of an expired, previously trusted certificate. ### Details Affected Code * Sources/JWTKit/X5C/X5CVerifier.swift (certificate validation order) * Sources/JWTKit/X5C/ValidationTimePayload.swift The verification flow is: 1. Parse JWT 2. D",
  "translation": "none",
  "severity": "medium",
  "cvssScore": 4.9,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:N/I:H/A:N",
  "os": [],
  "languages": [
    "Swift"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "SwiftURL",
      "name": "github.com/vapor/jwt-kit",
      "vulnerableRange": "<= 5.7.1",
      "fixedVersion": "5.8.0"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/vapor/jwt-kit/security/advisories/GHSA-pfgx-7g34-46fm",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142549",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142549"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-pfgx-7g34-46fm",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-pfgx-7g34-46fm"
    },
    {
      "kind": "patch",
      "url": "https://github.com/vapor/jwt-kit/commit/8229a0aff8e60ab89f40839db4ea3e847a79bfa5",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/vapor/jwt-kit/releases/tag/5.8.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-02T22:05:14Z",
  "updatedAt": "2026-12-02T22:05:15Z",
  "firstSeenAt": "2026-12-03T21:58:32.658Z",
  "week": "2026-W49"
}
---

# JWTKit\: X\.509 validation time controlled by unauthenticated JWT payload \(certificate expiration bypass\)

- **ID**: CVE\-2026\-142549 / GHSA\-pfgx\-7g34\-46fm
- **危険度**: Medium（警告） (CVSS 4.9)
- **言語**: Swift
- **パッケージ**: SwiftURL/github\.com/vapor/jwt\-kit &lt;\= 5\.7\.1 → 5\.8\.0
- **公開**: 2026-12-02

## 原文

\#\#\# Summary X5CVerifier\.verifyJWS\(\) decodes ValidationTimePayload\.signedDate before verifying the JWS signature and uses it as fixedExpiryValidationTime during X\.509 certificate validation\. Since signedDate originates from an unauthenticated payload, an attacker can backdate certificate validation and bypass certificate expiration if they possess the private key of an expired, previously trusted certificate\. \#\#\# Details Affected Code \* Sources/JWTKit/X5C/X5CVerifier\.swift \(certificate validation order\) \* Sources/JWTKit/X5C/ValidationTimePayload\.swift The verification flow is\: 1\. Parse JWT 2\. D

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/vapor/jwt-kit/security/advisories/GHSA-pfgx-7g34-46fm>)
- [NVD CVE\-2026\-142549](<https://nvd.nist.gov/vuln/detail/CVE-2026-142549>)
- [GitHub Advisory GHSA\-pfgx\-7g34\-46fm](<https://github.com/advisories/GHSA-pfgx-7g34-46fm>)
- [修正 \(github\.com\)](<https://github.com/vapor/jwt-kit/commit/8229a0aff8e60ab89f40839db4ea3e847a79bfa5>)
- [github\.com](<https://github.com/vapor/jwt-kit/releases/tag/5.8.0>)
