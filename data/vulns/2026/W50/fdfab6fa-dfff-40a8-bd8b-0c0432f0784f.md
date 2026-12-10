---
{
  "uuid": "fdfab6fa-dfff-40a8-bd8b-0c0432f0784f",
  "ids": [
    "CVE-2026-146709"
  ],
  "title": "A flaw was found in librelp.",
  "summary": "A flaw was found in librelp. An attacker on the network can bypass peer authentication to inject forged log entries or intercept sensitive log data. This issue occurs when Transport Layer Security (TLS) is configured with a list of permitted peers but no authentication mode is explicitly set, causing the system to accept unverified anonymous connections. An attacker can exploit this weakness to impersonate trusted log senders or receivers operating over the Reliable Event Logging Protocol (RELP).",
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
      "url": "https://access.redhat.com/security/cve/CVE-2026-146709",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-146709",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-146709"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2595520",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    }
  ],
  "publishedAt": "2026-12-10T09:17:36.400Z",
  "updatedAt": "2026-12-10T09:17:36.560Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# A flaw was found in librelp\.

- **ID**: CVE\-2026\-146709
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-10

## 原文

A flaw was found in librelp\. An attacker on the network can bypass peer authentication to inject forged log entries or intercept sensitive log data\. This issue occurs when Transport Layer Security \(TLS\) is configured with a list of permitted peers but no authentication mode is explicitly set, causing the system to accept unverified anonymous connections\. An attacker can exploit this weakness to impersonate trusted log senders or receivers operating over the Reliable Event Logging Protocol \(RELP\)\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-146709>)
- [NVD CVE\-2026\-146709](<https://nvd.nist.gov/vuln/detail/CVE-2026-146709>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2595520>)
