---
{
  "uuid": "4fb19f66-be34-494e-aeed-a9e8ff9ca2e9",
  "ids": [
    "CVE-2026-152151"
  ],
  "title": "Source review identified potential custom-host authorization bypass in RHDH Operator.",
  "summary": "Source review identified potential custom-host authorization bypass in RHDH Operator. A tenant-controlled Backstage resource can supply a Route hostname that the operator creates using its broader custom-host permission. If accepted by ingress admission, this may allow a tenant to claim a hostname they could not create directly.",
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
      "url": "https://access.redhat.com/security/cve/CVE-2026-133354",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/security/cve/CVE-2026-152151",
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
  "updatedAt": "2026-12-16T21:22:08.720Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# Source review identified potential custom\-host authorization bypass in RHDH Operator\.

- **ID**: CVE\-2026\-152151
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-15

## 原文

Source review identified potential custom\-host authorization bypass in RHDH Operator\. A tenant\-controlled Backstage resource can supply a Route hostname that the operator creates using its broader custom\-host permission\. If accepted by ingress admission, this may allow a tenant to claim a hostname they could not create directly\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-133354>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-152151>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/vulnerabilities/RHSB-2026-022>)
- [NVD CVE\-2026\-152151](<https://nvd.nist.gov/vuln/detail/CVE-2026-152151>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2596856>)
