---
{
  "uuid": "96ac94d8-a2db-490d-ba39-2dead0aa1fe6",
  "ids": [
    "GHSA-3hmc-phch-vq53"
  ],
  "title": "d9: Directus Vulnerable to Unauthenticated Denial of Service via GraphQL Alias Amplification of Expensive Health Check Resolver",
  "summary": "> Port of upstream [GHSA-6q22-g298-grjh](https://github.com/advisories/GHSA-6q22-g298-grjh). d9 inherits the vulnerable code from Directus 9. Fixed in d9 by #468, released in `@wbce-d9/api` 12.7.3, `@wbce-d9/directus9` 12.0.25. ## Summary The GraphQL specification permits a single query to repeat the same field multiple times using aliases, with each alias resolved independently by default. Directus did not deduplicate resolver invocations within a single request, meaning each alias triggered a full, independent execution of the underlying resolver. The health check resolver ran all backend ch",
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
      "name": "@wbce-d9/api",
      "vulnerableRange": "<= 12.7.2",
      "fixedVersion": "12.7.3"
    },
    {
      "ecosystem": "npm",
      "name": "@wbce-d9/directus9",
      "vulnerableRange": "<= 12.0.24",
      "fixedVersion": "12.0.25"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/LaWebcapsule/d9/security/advisories/GHSA-3hmc-phch-vq53",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-3hmc-phch-vq53",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-3hmc-phch-vq53"
    },
    {
      "kind": "patch",
      "url": "https://github.com/LaWebcapsule/d9/commit/cfb05b8fc5bb00d15b00ed385caa848f694b2ccf",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/github/advisory-database-curation/issues/468",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-09T22:46:27Z",
  "updatedAt": "2026-12-09T22:46:30Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# d9\: Directus Vulnerable to Unauthenticated Denial of Service via GraphQL Alias Amplification of Expensive Health Check Resolver

- **ID**: GHSA\-3hmc\-phch\-vq53
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: JavaScript/TypeScript
- **パッケージ**: npm/@wbce\-d9/api &lt;\= 12\.7\.2 → 12\.7\.3, npm/@wbce\-d9/directus9 &lt;\= 12\.0\.24 → 12\.0\.25
- **公開**: 2026-12-09

## 原文

&gt; Port of upstream \[GHSA\-6q22\-g298\-grjh\]\(https\://github\.com/advisories/GHSA\-6q22\-g298\-grjh\)\. d9 inherits the vulnerable code from Directus 9\. Fixed in d9 by \#468, released in \`@wbce\-d9/api\` 12\.7\.3, \`@wbce\-d9/directus9\` 12\.0\.25\. \#\# Summary The GraphQL specification permits a single query to repeat the same field multiple times using aliases, with each alias resolved independently by default\. Directus did not deduplicate resolver invocations within a single request, meaning each alias triggered a full, independent execution of the underlying resolver\. The health check resolver ran all backend ch

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/LaWebcapsule/d9/security/advisories/GHSA-3hmc-phch-vq53>)
- [GitHub Advisory GHSA\-3hmc\-phch\-vq53](<https://github.com/advisories/GHSA-3hmc-phch-vq53>)
- [修正 \(github\.com\)](<https://github.com/LaWebcapsule/d9/commit/cfb05b8fc5bb00d15b00ed385caa848f694b2ccf>)
- [github\.com](<https://github.com/github/advisory-database-curation/issues/468>)
