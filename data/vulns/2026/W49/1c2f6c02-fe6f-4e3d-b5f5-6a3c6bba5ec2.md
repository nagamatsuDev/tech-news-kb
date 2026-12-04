---
{
  "uuid": "1c2f6c02-fe6f-4e3d-b5f5-6a3c6bba5ec2",
  "ids": [
    "CVE-2026-115422"
  ],
  "title": "A flaw was found in 389 Directory Server.",
  "summary": "A flaw was found in 389 Directory Server. The Virtual List View (VLV) candidate-list construction evaluates LDAP search filters without enforcing attribute access controls, then publishes the resulting candidate count in the VLV response control. A client permitted to issue VLV requests can submit chosen ordering assertions against protected attributes and observe changes in contentCount, disclosing protected attribute values without read or search permission on those attributes.",
  "translation": "none",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://access.redhat.com/errata/RHSA-2026:105331",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/errata/RHSA-2026:105332",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/errata/RHSA-2026:105333",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-115422",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-115422"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2558786",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    }
  ],
  "publishedAt": "2026-11-30T23:17:22.990Z",
  "updatedAt": "2026-12-04T02:16:56.103Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# A flaw was found in 389 Directory Server\.

- **ID**: CVE\-2026\-115422
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-11-30

## 原文

A flaw was found in 389 Directory Server\. The Virtual List View \(VLV\) candidate\-list construction evaluates LDAP search filters without enforcing attribute access controls, then publishes the resulting candidate count in the VLV response control\. A client permitted to issue VLV requests can submit chosen ordering assertions against protected attributes and observe changes in contentCount, disclosing protected attribute values without read or search permission on those attributes\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:105331>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:105332>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:105333>)
- [NVD CVE\-2026\-115422](<https://nvd.nist.gov/vuln/detail/CVE-2026-115422>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2558786>)
