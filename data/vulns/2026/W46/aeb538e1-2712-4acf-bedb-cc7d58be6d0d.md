---
{
  "uuid": "aeb538e1-2712-4acf-bedb-cc7d58be6d0d",
  "ids": [
    "CVE-2026-126837",
    "GHSA-qmhq-mh7j-xr7c"
  ],
  "title": "MongoDB Node.js driver SRV validation can redirect database traffic outside the expected domain",
  "summary": "### Impact Users of `mongodb+srv://` are susceptible to a crafted SRV record (specifically its `target`) that would redirect their traffic through an attacker-controlled host. TLS does not mitigate this: the driver verifies the certificate against the host it was redirected to, which the attacker owns. Applications using “mongodb://” connection strings are not impacted. ### Workarounds Use a `mongodb://` connection string with a list of hosts. This avoids SRV lookups. The only other mitigation is upgrading the Node Driver to v7.8.0. ### Proof of Concept Reproducing this issue requires control",
  "translation": "none",
  "severity": "critical",
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "npm",
      "name": "mongodb",
      "vulnerableRange": ">= 3.3.3, < 7.8.0",
      "fixedVersion": "7.8.0"
    }
  ],
  "sources": [
    "nvd",
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/mongodb/node-mongodb-native/security/advisories/GHSA-qmhq-mh7j-xr7c",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-126837",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-126837"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-qmhq-mh7j-xr7c",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-qmhq-mh7j-xr7c"
    },
    {
      "kind": "patch",
      "url": "https://github.com/mongodb/node-mongodb-native/pull/5065",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/mongodb/node-mongodb-native/commit/19e2d3b83768d78754de6332345303c95b9f67eb",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/mongodb/node-mongodb-native/releases/tag/v7.8.0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://jira.mongodb.org/browse/NODE-7830",
      "host": "jira.mongodb.org",
      "label": "jira.mongodb.org"
    },
    {
      "kind": "reference",
      "url": "https://nvd.nist.gov/vuln/detail/cve-2026-126837",
      "host": "nvd.nist.gov",
      "label": "nvd.nist.gov"
    }
  ],
  "publishedAt": "2026-11-12T17:17:33.320Z",
  "updatedAt": "2026-12-08T23:20:45Z",
  "firstSeenAt": "2026-11-16T07:24:38.436Z",
  "week": "2026-W46"
}
---

# MongoDB Node\.js driver SRV validation can redirect database traffic outside the expected domain

- **ID**: CVE\-2026\-126837 / GHSA\-qmhq\-mh7j\-xr7c
- **危険度**: Critical（緊急）
- **言語**: JavaScript/TypeScript
- **パッケージ**: npm/mongodb &gt;\= 3\.3\.3, &lt; 7\.8\.0 → 7\.8\.0
- **公開**: 2026-11-12

## 原文

\#\#\# Impact Users of \`mongodb\+srv\://\` are susceptible to a crafted SRV record \(specifically its \`target\`\) that would redirect their traffic through an attacker\-controlled host\. TLS does not mitigate this\: the driver verifies the certificate against the host it was redirected to, which the attacker owns\. Applications using “mongodb\://” connection strings are not impacted\. \#\#\# Workarounds Use a \`mongodb\://\` connection string with a list of hosts\. This avoids SRV lookups\. The only other mitigation is upgrading the Node Driver to v7\.8\.0\. \#\#\# Proof of Concept Reproducing this issue requires control

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/mongodb/node-mongodb-native/security/advisories/GHSA-qmhq-mh7j-xr7c>)
- [NVD CVE\-2026\-126837](<https://nvd.nist.gov/vuln/detail/CVE-2026-126837>)
- [GitHub Advisory GHSA\-qmhq\-mh7j\-xr7c](<https://github.com/advisories/GHSA-qmhq-mh7j-xr7c>)
- [修正 \(github\.com\)](<https://github.com/mongodb/node-mongodb-native/pull/5065>)
- [修正 \(github\.com\)](<https://github.com/mongodb/node-mongodb-native/commit/19e2d3b83768d78754de6332345303c95b9f67eb>)
- [github\.com](<https://github.com/mongodb/node-mongodb-native/releases/tag/v7.8.0>)
- [jira\.mongodb\.org](<https://jira.mongodb.org/browse/NODE-7830>)
- [nvd\.nist\.gov](<https://nvd.nist.gov/vuln/detail/cve-2026-126837>)
