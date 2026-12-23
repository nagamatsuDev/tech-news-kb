---
{
  "uuid": "8dbec8b7-c144-4e6d-891b-4faf0a76efeb",
  "ids": [
    "CVE-2026-145165",
    "GHSA-42h4-gpjh-8xhf"
  ],
  "title": "domutils: Many nodes from deeply nested or wide documents cause excessive CPU use in removeSubsets()",
  "summary": "### Impact Applications that pass many nodes of untrusted HTML or XML documents to domutils' `removeSubsets()` are affected. css-select calls it on the context nodes whenever a query is given an array of roots, such as `selectAll(query, nodes)` and cheerio's `.find()`. For each node, `removeSubsets()` searched the whole array for the node and for each of its ancestors, and removed nodes with `splice()`, so its running time grew with the square of the number of nodes, times their depth. With domutils 4.0.2 on Node.js, 5,000 elements inside 5,000 nested elements (50 KB) take 15 seconds and 40,00",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "npm",
      "name": "domutils",
      "vulnerableRange": ">= 1.3.0, <= 4.0.2",
      "fixedVersion": "4.1.0"
    }
  ],
  "sources": [
    "nvd",
    "ghsa"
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
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-42h4-gpjh-8xhf",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-42h4-gpjh-8xhf"
    },
    {
      "kind": "patch",
      "url": "https://github.com/fb55/domutils/pull/2313",
      "host": "github.com",
      "label": "修正 (github.com)"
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
  "updatedAt": "2026-12-22T18:51:00Z",
  "firstSeenAt": "2026-12-05T04:03:33.177Z",
  "week": "2026-W49"
}
---

# domutils\: Many nodes from deeply nested or wide documents cause excessive CPU use in removeSubsets\(\)

- **ID**: CVE\-2026\-145165 / GHSA\-42h4\-gpjh\-8xhf
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: JavaScript/TypeScript
- **パッケージ**: npm/domutils &gt;\= 1\.3\.0, &lt;\= 4\.0\.2 → 4\.1\.0
- **公開**: 2026-12-04

## 原文

\#\#\# Impact Applications that pass many nodes of untrusted HTML or XML documents to domutils' \`removeSubsets\(\)\` are affected\. css\-select calls it on the context nodes whenever a query is given an array of roots, such as \`selectAll\(query, nodes\)\` and cheerio's \`\.find\(\)\`\. For each node, \`removeSubsets\(\)\` searched the whole array for the node and for each of its ancestors, and removed nodes with \`splice\(\)\`, so its running time grew with the square of the number of nodes, times their depth\. With domutils 4\.0\.2 on Node\.js, 5,000 elements inside 5,000 nested elements \(50 KB\) take 15 seconds and 40,00

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/fb55/domutils/security/advisories/GHSA-42h4-gpjh-8xhf>)
- [NVD CVE\-2026\-145165](<https://nvd.nist.gov/vuln/detail/CVE-2026-145165>)
- [GitHub Advisory GHSA\-42h4\-gpjh\-8xhf](<https://github.com/advisories/GHSA-42h4-gpjh-8xhf>)
- [修正 \(github\.com\)](<https://github.com/fb55/domutils/pull/2313>)
- [修正 \(github\.com\)](<https://github.com/fb55/domutils/commit/2c13c4f8db7838447659608e876099a8d1a28181>)
- [修正 \(github\.com\)](<https://github.com/fb55/domutils/commit/2c9cac0f3f6905cd91277b82493f1b13d921a1eb>)
- [github\.com](<https://github.com/fb55/domutils/releases/tag/v4.1.0>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/domutils-1.3.0-before-4.1.0-denial-of-service-via-removesubsets-inefficient-algorithm>)
