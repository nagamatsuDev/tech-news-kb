---
{
  "uuid": "d3c7ebdb-b4f7-4d70-ae20-571a58cf3bca",
  "ids": [
    "CVE-2026-162117",
    "GHSA-xmcr-vgrj-vxj8"
  ],
  "title": "UAParser.js: Polynomial ReDoS (Regular-Expression Denial-of-Service) in Naver and Archos detection",
  "summary": "The regular expression patterns used to recognize the `Naver` InApp browser and `Archos` devices can take a very long time to process certain specially crafted User-Agent strings, which can keep a server busy for a long time. Only server-side use of UAParser.js is affected, and the impact is availability only. When UAParser.js runs in a browser, an attacker can only slow down their own page. The fixes are in these commits: - https://github.com/faisalman/ua-parser-js/commit/40a3b94f5e751c16ab5683c31fd0ca0df7e6e6a3 - https://github.com/faisalman/ua-parser-js/commit/66ec1c94fc77926a3c850671def8b5",
  "translation": "none",
  "severity": "medium",
  "cvssScore": 5.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:L",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "npm",
      "name": "ua-parser-js",
      "vulnerableRange": ">= 0.1.0, <= 0.7.41",
      "fixedVersion": "0.7.42"
    },
    {
      "ecosystem": "npm",
      "name": "ua-parser-js",
      "vulnerableRange": ">= 1.0.0, <= 1.0.41",
      "fixedVersion": "1.0.42"
    },
    {
      "ecosystem": "npm",
      "name": "ua-parser-js",
      "vulnerableRange": ">= 2.0.0, <= 2.0.10",
      "fixedVersion": "2.0.11"
    },
    {
      "ecosystem": "npm",
      "name": "@ua-parser-js/pro-personal",
      "vulnerableRange": ">= 2.0.0, <= 2.0.10",
      "fixedVersion": "2.0.11"
    },
    {
      "ecosystem": "npm",
      "name": "@ua-parser-js/pro-business",
      "vulnerableRange": ">= 2.0.0, <= 2.0.10",
      "fixedVersion": "2.0.11"
    },
    {
      "ecosystem": "npm",
      "name": "@ua-parser-js/pro-enterprise",
      "vulnerableRange": ">= 2.0.0, <= 2.0.10",
      "fixedVersion": "2.0.11"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/faisalman/ua-parser-js/security/advisories/GHSA-xmcr-vgrj-vxj8",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162117",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162117"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-xmcr-vgrj-vxj8",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-xmcr-vgrj-vxj8"
    },
    {
      "kind": "patch",
      "url": "https://github.com/faisalman/ua-parser-js/commit/39358971a249e1e78293d1cf49c6d0581bc5c132",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/faisalman/ua-parser-js/commit/40a3b94f5e751c16ab5683c31fd0ca0df7e6e6a3",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/faisalman/ua-parser-js/commit/66ec1c94fc77926a3c850671def8b5dcbea3576d",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/faisalman/ua-parser-js/releases/tag/0.7.42",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/faisalman/ua-parser-js/releases/tag/1.0.42",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/faisalman/ua-parser-js/releases/tag/2.0.11",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-29T23:15:30Z",
  "updatedAt": "2026-12-29T23:15:33Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# UAParser\.js\: Polynomial ReDoS \(Regular\-Expression Denial\-of\-Service\) in Naver and Archos detection

- **ID**: CVE\-2026\-162117 / GHSA\-xmcr\-vgrj\-vxj8
- **危険度**: Medium（警告） (CVSS 5.3)
- **言語**: JavaScript/TypeScript
- **パッケージ**: npm/ua\-parser\-js &gt;\= 0\.1\.0, &lt;\= 0\.7\.41 → 0\.7\.42, npm/ua\-parser\-js &gt;\= 1\.0\.0, &lt;\= 1\.0\.41 → 1\.0\.42, npm/ua\-parser\-js &gt;\= 2\.0\.0, &lt;\= 2\.0\.10 → 2\.0\.11, npm/@ua\-parser\-js/pro\-personal &gt;\= 2\.0\.0, &lt;\= 2\.0\.10 → 2\.0\.11, npm/@ua\-parser\-js/pro\-business &gt;\= 2\.0\.0, &lt;\= 2\.0\.10 → 2\.0\.11, npm/@ua\-parser\-js/pro\-enterprise &gt;\= 2\.0\.0, &lt;\= 2\.0\.10 → 2\.0\.11
- **公開**: 2026-12-29

## 原文

The regular expression patterns used to recognize the \`Naver\` InApp browser and \`Archos\` devices can take a very long time to process certain specially crafted User\-Agent strings, which can keep a server busy for a long time\. Only server\-side use of UAParser\.js is affected, and the impact is availability only\. When UAParser\.js runs in a browser, an attacker can only slow down their own page\. The fixes are in these commits\: \- https\://github\.com/faisalman/ua\-parser\-js/commit/40a3b94f5e751c16ab5683c31fd0ca0df7e6e6a3 \- https\://github\.com/faisalman/ua\-parser\-js/commit/66ec1c94fc77926a3c850671def8b5

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/faisalman/ua-parser-js/security/advisories/GHSA-xmcr-vgrj-vxj8>)
- [NVD CVE\-2026\-162117](<https://nvd.nist.gov/vuln/detail/CVE-2026-162117>)
- [GitHub Advisory GHSA\-xmcr\-vgrj\-vxj8](<https://github.com/advisories/GHSA-xmcr-vgrj-vxj8>)
- [修正 \(github\.com\)](<https://github.com/faisalman/ua-parser-js/commit/39358971a249e1e78293d1cf49c6d0581bc5c132>)
- [修正 \(github\.com\)](<https://github.com/faisalman/ua-parser-js/commit/40a3b94f5e751c16ab5683c31fd0ca0df7e6e6a3>)
- [修正 \(github\.com\)](<https://github.com/faisalman/ua-parser-js/commit/66ec1c94fc77926a3c850671def8b5dcbea3576d>)
- [github\.com](<https://github.com/faisalman/ua-parser-js/releases/tag/0.7.42>)
- [github\.com](<https://github.com/faisalman/ua-parser-js/releases/tag/1.0.42>)
- [github\.com](<https://github.com/faisalman/ua-parser-js/releases/tag/2.0.11>)
