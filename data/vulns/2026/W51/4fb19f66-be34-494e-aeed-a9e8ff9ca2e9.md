---
{
  "uuid": "4fb19f66-be34-494e-aeed-a9e8ff9ca2e9",
  "ids": [
    "CVE-2026-152151"
  ],
  "title": "A flaw was found in the Red Hat Developer Hub Operator.",
  "summary": "A flaw was found in the Red Hat Developer Hub Operator. An authenticated user with permission to edit a namespace can specify an arbitrary route hostname within a custom resource configuration. Because the operator uses elevated cluster privileges without validating host ownership or user authorization, an attacker can claim and hijack route hostnames across other namespaces on the cluster.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N",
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
      "url": "https://access.redhat.com/errata/RHSA-2026:118130",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/errata/RHSA-2026:121716",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/security/cve/CVE-2026-133354",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-152151",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-152151"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2596856",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    }
  ],
  "publishedAt": "2026-12-15T12:20:23.673Z",
  "updatedAt": "2026-12-23T18:19:18.800Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# A flaw was found in the Red Hat Developer Hub Operator\.

- **ID**: CVE\-2026\-152151
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-15

## 原文

A flaw was found in the Red Hat Developer Hub Operator\. An authenticated user with permission to edit a namespace can specify an arbitrary route hostname within a custom resource configuration\. Because the operator uses elevated cluster privileges without validating host ownership or user authorization, an attacker can claim and hijack route hostnames across other namespaces on the cluster\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:118130>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:121716>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-133354>)
- [NVD CVE\-2026\-152151](<https://nvd.nist.gov/vuln/detail/CVE-2026-152151>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2596856>)
