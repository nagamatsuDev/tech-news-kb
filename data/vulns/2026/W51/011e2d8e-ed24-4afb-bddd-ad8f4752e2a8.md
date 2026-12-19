---
{
  "uuid": "011e2d8e-ed24-4afb-bddd-ad8f4752e2a8",
  "ids": [
    "CVE-2026-94551"
  ],
  "title": "nfdump is a suite of tools for collecting, processing, and analyzing NetFlow, IPFIX, and sFlow data from network devices.",
  "summary": "nfdump is a suite of tools for collecting, processing, and analyzing NetFlow, IPFIX, and sFlow data from network devices. In versions 1.7.0.1 through 1.7.8, nfdump's nfcapd collector can free an IPFIX data-template sequencer during Options Template replacement without updating links in the sequencer ring. An unauthenticated sender who can reach the collector can induce a stale-pointer access during subsequent sub-template processing and crash the collector. Version 1.7.9 contains a patch.",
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
      "url": "https://github.com/phaag/nfdump/security/advisories/GHSA-35rg-4vr7-fmr2",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94551",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-94551"
    },
    {
      "kind": "reference",
      "url": "https://github.com/phaag/nfdump/releases/tag/v1.7.9",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-18T00:17:49.240Z",
  "updatedAt": "2026-12-18T21:27:13.310Z",
  "firstSeenAt": "2026-12-18T01:55:48.051Z",
  "week": "2026-W51"
}
---

# nfdump is a suite of tools for collecting, processing, and analyzing NetFlow, IPFIX, and sFlow data from network devices\.

- **ID**: CVE\-2026\-94551
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-18

## 原文

nfdump is a suite of tools for collecting, processing, and analyzing NetFlow, IPFIX, and sFlow data from network devices\. In versions 1\.7\.0\.1 through 1\.7\.8, nfdump's nfcapd collector can free an IPFIX data\-template sequencer during Options Template replacement without updating links in the sequencer ring\. An unauthenticated sender who can reach the collector can induce a stale\-pointer access during subsequent sub\-template processing and crash the collector\. Version 1\.7\.9 contains a patch\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/phaag/nfdump/security/advisories/GHSA-35rg-4vr7-fmr2>)
- [NVD CVE\-2026\-94551](<https://nvd.nist.gov/vuln/detail/CVE-2026-94551>)
- [github\.com](<https://github.com/phaag/nfdump/releases/tag/v1.7.9>)
