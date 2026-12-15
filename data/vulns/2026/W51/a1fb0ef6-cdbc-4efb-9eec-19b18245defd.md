---
{
  "uuid": "a1fb0ef6-cdbc-4efb-9eec-19b18245defd",
  "ids": [
    "CVE-2026-140019"
  ],
  "title": "A path traversal vulnerability was found in oc-mirror's v1 engine.",
  "summary": "A path traversal vulnerability was found in oc-mirror's v1 engine. When importing a mirror archive with oc-mirror --v1 --from on a disconnected host, the unarchive() function writes each archive entry to a path computed without validating that it remains inside the destination directory. A crafted mirror archive can exploit this to write files with attacker-controlled content and permissions at arbitrary locations on the host performing the import, potentially leading to code execution with the privileges of the oc-mirror process.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.1,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:N/I:H/A:H",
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
      "url": "https://access.redhat.com/security/cve/CVE-2026-140019",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140019",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-140019"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2587508",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    }
  ],
  "publishedAt": "2026-12-14T12:17:44.040Z",
  "updatedAt": "2026-12-14T18:19:48.790Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# A path traversal vulnerability was found in oc\-mirror's v1 engine\.

- **ID**: CVE\-2026\-140019
- **危険度**: High（重要） (CVSS 7.1)
- **公開**: 2026-12-14

## 原文

A path traversal vulnerability was found in oc\-mirror's v1 engine\. When importing a mirror archive with oc\-mirror \-\-v1 \-\-from on a disconnected host, the unarchive\(\) function writes each archive entry to a path computed without validating that it remains inside the destination directory\. A crafted mirror archive can exploit this to write files with attacker\-controlled content and permissions at arbitrary locations on the host performing the import, potentially leading to code execution with the privileges of the oc\-mirror process\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-140019>)
- [NVD CVE\-2026\-140019](<https://nvd.nist.gov/vuln/detail/CVE-2026-140019>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2587508>)
