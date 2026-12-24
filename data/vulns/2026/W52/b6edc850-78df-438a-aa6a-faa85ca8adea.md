---
{
  "uuid": "b6edc850-78df-438a-aa6a-faa85ca8adea",
  "ids": [
    "CVE-2026-158889"
  ],
  "title": "Ruflo before 3.7.0-alpha.70 contains an improper signature verification vulnerability in PluginDiscoveryService where verifyRegistrySigna...",
  "summary": "Ruflo before 3.7.0-alpha.70 contains an improper signature verification vulnerability in PluginDiscoveryService where verifyRegistrySignature() never checks the Ed25519 signature and discoverRegistry() keeps using unverified registries. Attackers controlling a malicious IPFS gateway or the network path can serve a forged registry pointing to attacker-controlled tarballs that users install with default network, filesystem, memory and hooks permissions.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-158889",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-158889"
    },
    {
      "kind": "patch",
      "url": "https://github.com/ruvnet/ruflo/commit/d2a103f445f05f4b4b4c264d6c04e6014797af34",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/ruvnet/ruflo/pull/1922",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/ruvnet/ruflo/pull/2060",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ruvnet/ruflo/blob/37b3760b2a4f8700d8681c424c5ed335369cbf72/v3/@claude-flow/cli/src/plugins/store/discovery.ts#L1202-L1209",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ruvnet/ruflo/blob/37b3760b2a4f8700d8681c424c5ed335369cbf72/v3/@claude-flow/cli/src/plugins/store/discovery.ts#L182-L188",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/ruflo-before-3.7.0-alpha.70-improper-signature-verification-in-plugin-registry-discovery",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-23T15:18:56.560Z",
  "updatedAt": "2026-12-23T17:18:19.503Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# Ruflo before 3\.7\.0\-alpha\.70 contains an improper signature verification vulnerability in PluginDiscoveryService where verifyRegistrySigna\.\.\.

- **ID**: CVE\-2026\-158889
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-23

## 原文

Ruflo before 3\.7\.0\-alpha\.70 contains an improper signature verification vulnerability in PluginDiscoveryService where verifyRegistrySignature\(\) never checks the Ed25519 signature and discoverRegistry\(\) keeps using unverified registries\. Attackers controlling a malicious IPFS gateway or the network path can serve a forged registry pointing to attacker\-controlled tarballs that users install with default network, filesystem, memory and hooks permissions\.

## リンク

- [NVD CVE\-2026\-158889](<https://nvd.nist.gov/vuln/detail/CVE-2026-158889>)
- [修正 \(github\.com\)](<https://github.com/ruvnet/ruflo/commit/d2a103f445f05f4b4b4c264d6c04e6014797af34>)
- [修正 \(github\.com\)](<https://github.com/ruvnet/ruflo/pull/1922>)
- [修正 \(github\.com\)](<https://github.com/ruvnet/ruflo/pull/2060>)
- [github\.com](<https://github.com/ruvnet/ruflo/blob/37b3760b2a4f8700d8681c424c5ed335369cbf72/v3/@claude-flow/cli/src/plugins/store/discovery.ts#L1202-L1209>)
- [github\.com](<https://github.com/ruvnet/ruflo/blob/37b3760b2a4f8700d8681c424c5ed335369cbf72/v3/@claude-flow/cli/src/plugins/store/discovery.ts#L182-L188>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/ruflo-before-3.7.0-alpha.70-improper-signature-verification-in-plugin-registry-discovery>)
