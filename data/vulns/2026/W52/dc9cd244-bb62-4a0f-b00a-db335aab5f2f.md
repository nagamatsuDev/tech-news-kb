---
{
  "uuid": "dc9cd244-bb62-4a0f-b00a-db335aab5f2f",
  "ids": [
    "CVE-2026-125931"
  ],
  "title": "A flaw was found in Red Hat Quay.",
  "summary": "A flaw was found in Red Hat Quay. The OAuth application authorization endpoint does not compare the scope requested for a new token with the scopes of the credential used to authorize the application. An attacker holding a token of limited scope can obtain a token with any scope its user can approve, escalating a read only credential to repository, organization or user administration.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N",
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
      "url": "https://access.redhat.com/errata/RHSA-2026:119309",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/errata/RHSA-2026:119312",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/errata/RHSA-2026:119313",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-125931",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-125931"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2569713",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    }
  ],
  "publishedAt": "2026-12-20T20:40:49.650Z",
  "updatedAt": "2026-12-20T20:40:49.810Z",
  "firstSeenAt": "2026-12-21T01:48:04.922Z",
  "week": "2026-W52"
}
---

# A flaw was found in Red Hat Quay\.

- **ID**: CVE\-2026\-125931
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-20

## 原文

A flaw was found in Red Hat Quay\. The OAuth application authorization endpoint does not compare the scope requested for a new token with the scopes of the credential used to authorize the application\. An attacker holding a token of limited scope can obtain a token with any scope its user can approve, escalating a read only credential to repository, organization or user administration\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:119309>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:119312>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:119313>)
- [NVD CVE\-2026\-125931](<https://nvd.nist.gov/vuln/detail/CVE-2026-125931>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2569713>)
