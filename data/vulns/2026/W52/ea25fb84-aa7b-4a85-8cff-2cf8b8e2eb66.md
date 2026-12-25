---
{
  "uuid": "ea25fb84-aa7b-4a85-8cff-2cf8b8e2eb66",
  "ids": [
    "CVE-2026-158196"
  ],
  "title": "A flaw was found in the OpenPERouter operator.",
  "summary": "A flaw was found in the OpenPERouter operator. Due to improper authorization controls in Custom Resource Definitions (CRDs) aggregated by the Operator Lifecycle Manager (OLM), namespace-level users are automatically granted permissions over privileged cluster resources. An authenticated user with namespace editing privileges can exploit this flaw to trigger privileged node-level controller actions. This allows the attacker to escalate privileges, manipulate host network interface bindings, and execute arbitrary code on cluster nodes.",
  "titleJa": "フラウは OpenPERouter オペレータで発見された。",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://access.redhat.com/security/cve/CVE-2026-133354",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/security/cve/CVE-2026-158196",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/security/vulnerabilities/RHSB-2026-022",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-158196",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-158196"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2596812",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    }
  ],
  "publishedAt": "2026-12-23T17:18:15.123Z",
  "updatedAt": "2026-12-24T19:18:17.220Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# フラウは OpenPERouter オペレータで発見された。

- **ID**: CVE\-2026\-158196
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-23

## 原文

A flaw was found in the OpenPERouter operator\. Due to improper authorization controls in Custom Resource Definitions \(CRDs\) aggregated by the Operator Lifecycle Manager \(OLM\), namespace\-level users are automatically granted permissions over privileged cluster resources\. An authenticated user with namespace editing privileges can exploit this flaw to trigger privileged node\-level controller actions\. This allows the attacker to escalate privileges, manipulate host network interface bindings, and execute arbitrary code on cluster nodes\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-133354>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-158196>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/vulnerabilities/RHSB-2026-022>)
- [NVD CVE\-2026\-158196](<https://nvd.nist.gov/vuln/detail/CVE-2026-158196>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2596812>)
