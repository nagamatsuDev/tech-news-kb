---
{
  "uuid": "074a44b0-dfbc-4b14-a18f-f6b4bfcbc4a4",
  "ids": [
    "CVE-2026-140309"
  ],
  "title": "A local attacker pre-creates a symbolic link at a predictable path (e.g.",
  "summary": "A local attacker pre-creates a symbolic link at a predictable path (e.g. /tmp/malcolm.answer) pointing at a target file before the root-privileged installation hook executes. When the hook writes its debconf template content via shell redirection to that path, the write follows the symlink and truncates or overwrites the link's target instead of the intended temp file.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.1,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140309",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-140309"
    },
    {
      "kind": "reference",
      "url": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-01",
      "host": "www.cisa.gov",
      "label": "www.cisa.gov"
    }
  ],
  "publishedAt": "2026-12-15T22:19:44.083Z",
  "updatedAt": "2026-12-15T22:19:44.083Z",
  "firstSeenAt": "2026-12-16T10:03:51.754Z",
  "week": "2026-W51"
}
---

# A local attacker pre\-creates a symbolic link at a predictable path \(e\.g\.

- **ID**: CVE\-2026\-140309
- **危険度**: High（重要） (CVSS 7.1)
- **公開**: 2026-12-15

## 原文

A local attacker pre\-creates a symbolic link at a predictable path \(e\.g\. /tmp/malcolm\.answer\) pointing at a target file before the root\-privileged installation hook executes\. When the hook writes its debconf template content via shell redirection to that path, the write follows the symlink and truncates or overwrites the link's target instead of the intended temp file\.

## リンク

- [NVD CVE\-2026\-140309](<https://nvd.nist.gov/vuln/detail/CVE-2026-140309>)
- [www\.cisa\.gov](<https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-01>)
