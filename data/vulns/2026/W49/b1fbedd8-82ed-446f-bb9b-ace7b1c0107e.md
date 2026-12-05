---
{
  "uuid": "b1fbedd8-82ed-446f-bb9b-ace7b1c0107e",
  "ids": [
    "CVE-2026-116974"
  ],
  "title": "The GraphQL response cache for /api/v1/graphql in dotCMS before 26.10.23-02 (25.07.10 LTS before v23) stored responses under a key built ...",
  "summary": "The GraphQL response cache for /api/v1/graphql in dotCMS before 26.10.23-02 (25.07.10 LTS before v23) stored responses under a key built only from the request body or a client-supplied cache key, without the caller's identity or request context, and looked entries up before authentication. An unauthenticated requester could therefore receive a response that had been cached for a privileged user, disclosing permission-restricted content. Unauthenticated callers could also poison or invalidate cache entries, for example causing content cached for one site or language to be served for another, and request unbounded cache lifetimes.\n\nFixed in 26.10.23-02 and later, and in LTS 25.07.10 v23 and later. The cache key is now derived on the server from the request body, the caller's credential and the request context (site, language, variant, persona and page mode), a client-supplied cache key only adds a namespace to it, client-requested lifetimes are capped by cache.graphqlquerycache.maxseconds (default 3600 seconds), and only callers presenting a credential can clear an entry.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.3,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:L/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-116974",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-116974"
    },
    {
      "kind": "reference",
      "url": "https://dev.dotcms.com/docs/manage/access-and-security/security-and-privacy/known-security-issues?issueNumber=SI-105",
      "host": "dev.dotcms.com",
      "label": "dev.dotcms.com"
    }
  ],
  "publishedAt": "2026-12-04T20:19:14.447Z",
  "updatedAt": "2026-12-04T20:19:14.447Z",
  "firstSeenAt": "2026-12-05T04:03:33.177Z",
  "week": "2026-W49"
}
---

# The GraphQL response cache for /api/v1/graphql in dotCMS before 26\.10\.23\-02 \(25\.07\.10 LTS before v23\) stored responses under a key built \.\.\.

- **ID**: CVE\-2026\-116974
- **危険度**: High（重要） (CVSS 8.3)
- **公開**: 2026-12-04

## 原文

The GraphQL response cache for /api/v1/graphql in dotCMS before 26\.10\.23\-02 \(25\.07\.10 LTS before v23\) stored responses under a key built only from the request body or a client\-supplied cache key, without the caller's identity or request context, and looked entries up before authentication\. An unauthenticated requester could therefore receive a response that had been cached for a privileged user, disclosing permission\-restricted content\. Unauthenticated callers could also poison or invalidate cache entries, for example causing content cached for one site or language to be served for another, and request unbounded cache lifetimes\.
  
Fixed in 26\.10\.23\-02 and later, and in LTS 25\.07\.10 v23 and later\. The cache key is now derived on the server from the request body, the caller's credential and the request context \(site, language, variant, persona and page mode\), a client\-supplied cache key only adds a namespace to it, client\-requested lifetimes are capped by cache\.graphqlquerycache\.maxseconds \(default 3600 seconds\), and only callers presenting a credential can clear an entry\.

## リンク

- [NVD CVE\-2026\-116974](<https://nvd.nist.gov/vuln/detail/CVE-2026-116974>)
- [dev\.dotcms\.com](<https://dev.dotcms.com/docs/manage/access-and-security/security-and-privacy/known-security-issues?issueNumber=SI-105>)
