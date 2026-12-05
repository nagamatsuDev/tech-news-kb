---
{
  "uuid": "8dbec8b7-c144-4e6d-891b-4faf0a76efeb",
  "ids": [
    "CVE-2026-145165"
  ],
  "title": "domutils 1.3.0 before 4.1.0 contains an inefficient algorithm in removeSubsets() that allows remote attackers to cause CPU exhaustion by ...",
  "summary": "domutils 1.3.0 before 4.1.0 contains an inefficient algorithm in removeSubsets() that allows remote attackers to cause CPU exhaustion by supplying documents with many nested or sibling nodes. Attackers can submit crafted HTML or XML processed by css-select selectAll() or cheerio find() to block the Node.js event loop for seconds.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/fb55/domutils/security/advisories/GHSA-42h4-gpjh-8xhf",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145165",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-145165"
    },
    {
      "kind": "patch",
      "url": "https://github.com/fb55/domutils/commit/2c13c4f8db7838447659608e876099a8d1a28181",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/fb55/domutils/commit/2c9cac0f3f6905cd91277b82493f1b13d921a1eb",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/fb55/domutils/blob/v4.0.2/src/helpers.ts#L11-L40",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/fb55/domutils/releases/tag/v4.1.0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/domutils-1.3.0-before-4.1.0-denial-of-service-via-removesubsets-inefficient-algorithm",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-04T17:19:48.563Z",
  "updatedAt": "2026-12-04T20:19:29.477Z",
  "firstSeenAt": "2026-12-05T04:03:33.177Z",
  "week": "2026-W49"
}
---

# domutils 1\.3\.0 before 4\.1\.0 contains an inefficient algorithm in removeSubsets\(\) that allows remote attackers to cause CPU exhaustion by \.\.\.

- **ID**: CVE\-2026\-145165
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: JavaScript/TypeScript
- **公開**: 2026-12-04

## 原文

domutils 1\.3\.0 before 4\.1\.0 contains an inefficient algorithm in removeSubsets\(\) that allows remote attackers to cause CPU exhaustion by supplying documents with many nested or sibling nodes\. Attackers can submit crafted HTML or XML processed by css\-select selectAll\(\) or cheerio find\(\) to block the Node\.js event loop for seconds\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/fb55/domutils/security/advisories/GHSA-42h4-gpjh-8xhf>)
- [NVD CVE\-2026\-145165](<https://nvd.nist.gov/vuln/detail/CVE-2026-145165>)
- [修正 \(github\.com\)](<https://github.com/fb55/domutils/commit/2c13c4f8db7838447659608e876099a8d1a28181>)
- [修正 \(github\.com\)](<https://github.com/fb55/domutils/commit/2c9cac0f3f6905cd91277b82493f1b13d921a1eb>)
- [github\.com](<https://github.com/fb55/domutils/blob/v4.0.2/src/helpers.ts#L11-L40>)
- [github\.com](<https://github.com/fb55/domutils/releases/tag/v4.1.0>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/domutils-1.3.0-before-4.1.0-denial-of-service-via-removesubsets-inefficient-algorithm>)
