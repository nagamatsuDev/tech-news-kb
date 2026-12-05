---
{
  "uuid": "ab307acb-cd3f-4fa3-9d38-a9ded10ba274",
  "ids": [
    "CVE-2026-141328"
  ],
  "title": "MeepleStats before commit 17b84d0 contains a missing authentication vulnerability that allows unauthenticated attackers to retrieve all u...",
  "summary": "MeepleStats before commit 17b84d0 contains a missing authentication vulnerability that allows unauthenticated attackers to retrieve all user records via the GET /players route. Attackers can request the unprotected endpoint, which returns players_collection documents without field projection, to obtain emails and Werkzeug password hashes for offline cracking.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141328",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-141328"
    },
    {
      "kind": "patch",
      "url": "https://github.com/TommyTheHuman/MeepleStats/commit/17b84d0210876f38aff8cfc5a0bf1e8b358933af",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/TommyTheHuman/MeepleStats/blob/b84491c/backend/app/routes.py#L211-L221",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/TommyTheHuman/MeepleStats/issues/25",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/meeplestats-before-commit-17b84d0-unauthenticated-information-disclosure-via-players",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-01T16:18:25.663Z",
  "updatedAt": "2026-12-04T16:38:28.523Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# MeepleStats before commit 17b84d0 contains a missing authentication vulnerability that allows unauthenticated attackers to retrieve all u\.\.\.

- **ID**: CVE\-2026\-141328
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-01

## 原文

MeepleStats before commit 17b84d0 contains a missing authentication vulnerability that allows unauthenticated attackers to retrieve all user records via the GET /players route\. Attackers can request the unprotected endpoint, which returns players\_collection documents without field projection, to obtain emails and Werkzeug password hashes for offline cracking\.

## リンク

- [NVD CVE\-2026\-141328](<https://nvd.nist.gov/vuln/detail/CVE-2026-141328>)
- [修正 \(github\.com\)](<https://github.com/TommyTheHuman/MeepleStats/commit/17b84d0210876f38aff8cfc5a0bf1e8b358933af>)
- [github\.com](<https://github.com/TommyTheHuman/MeepleStats/blob/b84491c/backend/app/routes.py#L211-L221>)
- [github\.com](<https://github.com/TommyTheHuman/MeepleStats/issues/25>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/meeplestats-before-commit-17b84d0-unauthenticated-information-disclosure-via-players>)
