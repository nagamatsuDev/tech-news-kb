---
{
  "uuid": "2bae7af8-42ed-4cb1-beae-dbdd985f4d4f",
  "ids": [
    "CVE-2026-157897"
  ],
  "title": "SeaDoc sdoc-server through 3.0.11 contains a prototype pollution vulnerability in applyOperations() that allows authenticated users to wr...",
  "summary": "SeaDoc sdoc-server through 3.0.11 contains a prototype pollution vulnerability in applyOperations() that allows authenticated users to write arbitrary keys on Object.prototype by sending crafted slate operation paths. Attackers can send set_node and insert_node operations with paths like [0, \"__proto__\"] via the socket.io update-document message to bypass auth.js checks, reading other users' documents and accessing the system info endpoint.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.6,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-157897",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-157897"
    },
    {
      "kind": "patch",
      "url": "https://github.com/haiwen/sdoc-server/commit/864c159b6a17431afcbaea3d290acde691a66f35",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/haiwen/sdoc-server/pull/204",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/haiwen/sdoc-server/pull/205",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/haiwen/sdoc-server/blob/v3.0.11/src/middleware/auth.js#L24-L50",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/haiwen/sdoc-server/blob/v3.0.11/src/modules/sdoc/utils/slate-utils.js#L74-L109",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/seadoc-sdoc-server-through-3.0.11-prototype-pollution-via-update-document-operation-paths",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-22T16:24:08.600Z",
  "updatedAt": "2026-12-22T20:19:31.280Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# SeaDoc sdoc\-server through 3\.0\.11 contains a prototype pollution vulnerability in applyOperations\(\) that allows authenticated users to wr\.\.\.

- **ID**: CVE\-2026\-157897
- **危険度**: High（重要） (CVSS 7.6)
- **公開**: 2026-12-22

## 原文

SeaDoc sdoc\-server through 3\.0\.11 contains a prototype pollution vulnerability in applyOperations\(\) that allows authenticated users to write arbitrary keys on Object\.prototype by sending crafted slate operation paths\. Attackers can send set\_node and insert\_node operations with paths like \[0, "\_\_proto\_\_"\] via the socket\.io update\-document message to bypass auth\.js checks, reading other users' documents and accessing the system info endpoint\.

## リンク

- [NVD CVE\-2026\-157897](<https://nvd.nist.gov/vuln/detail/CVE-2026-157897>)
- [修正 \(github\.com\)](<https://github.com/haiwen/sdoc-server/commit/864c159b6a17431afcbaea3d290acde691a66f35>)
- [修正 \(github\.com\)](<https://github.com/haiwen/sdoc-server/pull/204>)
- [修正 \(github\.com\)](<https://github.com/haiwen/sdoc-server/pull/205>)
- [github\.com](<https://github.com/haiwen/sdoc-server/blob/v3.0.11/src/middleware/auth.js#L24-L50>)
- [github\.com](<https://github.com/haiwen/sdoc-server/blob/v3.0.11/src/modules/sdoc/utils/slate-utils.js#L74-L109>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/seadoc-sdoc-server-through-3.0.11-prototype-pollution-via-update-document-operation-paths>)
