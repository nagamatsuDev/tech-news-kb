---
{
  "uuid": "aefddc9b-ab74-44e1-9122-93ffa5ad3eb6",
  "ids": [
    "CVE-2026-142071"
  ],
  "title": "Directus 10.13.0 before 12.1.0 contains an incomplete fix for CVE-2026-35412 where the TUS resumable upload endpoint checks item-level ac...",
  "summary": "Directus 10.13.0 before 12.1.0 contains an incomplete fix for CVE-2026-35412 where the TUS resumable upload endpoint checks item-level access for the id upload metadata key but not for the adjacent replace_id key, which the upload completion handlers use to rewrite the referenced file through internal services that run without accountability, and does not normalize or uniqueness-check a client-supplied filename_disk. Authenticated users with create and update permissions on directus_files can name another user's file id in replace_id to overwrite that file's stored contents and metadata on instances with TUS_ENABLED set.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:L",
  "os": [],
  "languages": [],
  "products": [
    "monospace directus"
  ],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/directus/directus/security/advisories/GHSA-xjxq-pj7h-g676",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "vendor",
      "url": "https://github.com/directus/directus/security/advisories/GHSA-qqmv-5p3g-px89",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142071",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142071"
    },
    {
      "kind": "patch",
      "url": "https://github.com/directus/directus/pull/27803",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/directus/directus",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/directus/directus/releases/tag/v12.1.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-02T12:17:24.130Z",
  "updatedAt": "2026-12-04T15:12:59.910Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# Directus 10\.13\.0 before 12\.1\.0 contains an incomplete fix for CVE\-2026\-35412 where the TUS resumable upload endpoint checks item\-level ac\.\.\.

- **ID**: CVE\-2026\-142071
- **危険度**: High（重要） (CVSS 7.1)
- **公開**: 2026-12-02

## 原文

Directus 10\.13\.0 before 12\.1\.0 contains an incomplete fix for CVE\-2026\-35412 where the TUS resumable upload endpoint checks item\-level access for the id upload metadata key but not for the adjacent replace\_id key, which the upload completion handlers use to rewrite the referenced file through internal services that run without accountability, and does not normalize or uniqueness\-check a client\-supplied filename\_disk\. Authenticated users with create and update permissions on directus\_files can name another user's file id in replace\_id to overwrite that file's stored contents and metadata on instances with TUS\_ENABLED set\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/directus/directus/security/advisories/GHSA-xjxq-pj7h-g676>)
- [ベンダー発表 \(github\.com\)](<https://github.com/directus/directus/security/advisories/GHSA-qqmv-5p3g-px89>)
- [NVD CVE\-2026\-142071](<https://nvd.nist.gov/vuln/detail/CVE-2026-142071>)
- [修正 \(github\.com\)](<https://github.com/directus/directus/pull/27803>)
- [github\.com](<https://github.com/directus/directus>)
- [github\.com](<https://github.com/directus/directus/releases/tag/v12.1.0>)
