---
{
  "uuid": "155eb1ae-ecda-414f-bfbf-1eb4e4facfa6",
  "ids": [
    "CVE-2026-150341"
  ],
  "title": "Incus before 7.7.0 contains an authentication bypass vulnerability that allows remote attackers to access the API by presenting any JWT s...",
  "summary": "Incus before 7.7.0 contains an authentication bypass vulnerability that allows remote attackers to access the API by presenting any JWT signed by the configured OIDC issuer when oidc.audience is unset. Attackers can replay tokens issued to other applications, userless tokens, or ID tokens, or claim unverified email addresses, to gain full control of the Incus server or impersonate users.",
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
      "kind": "vendor",
      "url": "https://github.com/lxc/incus/security/advisories/GHSA-cp5w-98j2-x2hv",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-150341",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-150341"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/incus-before-7.7.0-oidc-authentication-bypass-via-unbound-jwt-tokens",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-11T20:18:34.257Z",
  "updatedAt": "2026-12-11T20:18:34.437Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# Incus before 7\.7\.0 contains an authentication bypass vulnerability that allows remote attackers to access the API by presenting any JWT s\.\.\.

- **ID**: CVE\-2026\-150341
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-11

## 原文

Incus before 7\.7\.0 contains an authentication bypass vulnerability that allows remote attackers to access the API by presenting any JWT signed by the configured OIDC issuer when oidc\.audience is unset\. Attackers can replay tokens issued to other applications, userless tokens, or ID tokens, or claim unverified email addresses, to gain full control of the Incus server or impersonate users\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/lxc/incus/security/advisories/GHSA-cp5w-98j2-x2hv>)
- [NVD CVE\-2026\-150341](<https://nvd.nist.gov/vuln/detail/CVE-2026-150341>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/incus-before-7.7.0-oidc-authentication-bypass-via-unbound-jwt-tokens>)
