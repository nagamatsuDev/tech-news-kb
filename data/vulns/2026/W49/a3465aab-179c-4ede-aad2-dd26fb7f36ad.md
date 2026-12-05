---
{
  "uuid": "a3465aab-179c-4ede-aad2-dd26fb7f36ad",
  "ids": [
    "CVE-2026-145081"
  ],
  "title": "Zebra zebrad before 7.1.0, zebra-state before 17.0.0, and zebra-consensus before 19.0.0 lack any total bound or eviction in the state orp...",
  "summary": "Zebra zebrad before 7.1.0, zebra-state before 17.0.0, and zebra-consensus before 19.0.0 lack any total bound or eviction in the state orphan queue and the checkpoint verifier queue, so blocks that can never be verified are retained. Remote peers can gossip blocks with nonexistent parents, serve far-ahead blocks during sync, or send them via submitblock, growing node memory until the operating system kills the process.",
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
      "url": "https://github.com/ZcashFoundation/zebra/security/advisories/GHSA-8qxv-5f2c-452c",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145081",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-145081"
    },
    {
      "kind": "patch",
      "url": "https://github.com/ZcashFoundation/zebra/commit/9185b974bb798291dad82eaf5a50f227f1407828",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/zebra-before-7.1.0-memory-exhaustion-via-unbounded-orphan-and-checkpoint-queues",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-04T17:19:41.030Z",
  "updatedAt": "2026-12-04T20:19:26.437Z",
  "firstSeenAt": "2026-12-05T04:03:33.177Z",
  "week": "2026-W49"
}
---

# Zebra zebrad before 7\.1\.0, zebra\-state before 17\.0\.0, and zebra\-consensus before 19\.0\.0 lack any total bound or eviction in the state orp\.\.\.

- **ID**: CVE\-2026\-145081
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-04

## 原文

Zebra zebrad before 7\.1\.0, zebra\-state before 17\.0\.0, and zebra\-consensus before 19\.0\.0 lack any total bound or eviction in the state orphan queue and the checkpoint verifier queue, so blocks that can never be verified are retained\. Remote peers can gossip blocks with nonexistent parents, serve far\-ahead blocks during sync, or send them via submitblock, growing node memory until the operating system kills the process\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/ZcashFoundation/zebra/security/advisories/GHSA-8qxv-5f2c-452c>)
- [NVD CVE\-2026\-145081](<https://nvd.nist.gov/vuln/detail/CVE-2026-145081>)
- [修正 \(github\.com\)](<https://github.com/ZcashFoundation/zebra/commit/9185b974bb798291dad82eaf5a50f227f1407828>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/zebra-before-7.1.0-memory-exhaustion-via-unbounded-orphan-and-checkpoint-queues>)
