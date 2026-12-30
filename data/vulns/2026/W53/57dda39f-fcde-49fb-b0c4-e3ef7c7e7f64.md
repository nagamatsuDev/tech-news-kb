---
{
  "uuid": "57dda39f-fcde-49fb-b0c4-e3ef7c7e7f64",
  "ids": [
    "CVE-2026-161940"
  ],
  "title": "Operately before 1.12.0 contains a stored cross-site scripting vulnerability that allows authenticated company members to execute scripts...",
  "summary": "Operately before 1.12.0 contains a stored cross-site scripting vulnerability that allows authenticated company members to execute scripts by uploading HTML blobs served inline without Content-Type or nosniff headers. Attackers can create a text/html blob via create_blob, share its /blobs/<id> link, and run API calls with victims' sessions, such as promoting themselves to company admin.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:N",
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
      "url": "https://github.com/operately/operately/security/advisories/GHSA-2pgc-m54f-8hqw",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161940",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-161940"
    },
    {
      "kind": "patch",
      "url": "https://github.com/operately/operately/commit/a1de11f97c1ef3db3c5f6a4b7baad226c0278f7b",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/operately/operately/blob/1.11.0/app/lib/operately_local_media_storage/plug.ex#L9-L18",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/operately/operately/blob/1.11.0/app/lib/operately_web/controllers/blob_controller.ex#L5-L20",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/operately/operately/releases/tag/1.12.0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/operately-before-1.12.0-stored-xss-via-local-media-storage-uploaded-files",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-29T16:20:22.923Z",
  "updatedAt": "2026-12-29T18:19:20.543Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# Operately before 1\.12\.0 contains a stored cross\-site scripting vulnerability that allows authenticated company members to execute scripts\.\.\.

- **ID**: CVE\-2026\-161940
- **危険度**: High（重要） (CVSS 7.3)
- **公開**: 2026-12-29

## 原文

Operately before 1\.12\.0 contains a stored cross\-site scripting vulnerability that allows authenticated company members to execute scripts by uploading HTML blobs served inline without Content\-Type or nosniff headers\. Attackers can create a text/html blob via create\_blob, share its /blobs/&lt;id&gt; link, and run API calls with victims' sessions, such as promoting themselves to company admin\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/operately/operately/security/advisories/GHSA-2pgc-m54f-8hqw>)
- [NVD CVE\-2026\-161940](<https://nvd.nist.gov/vuln/detail/CVE-2026-161940>)
- [修正 \(github\.com\)](<https://github.com/operately/operately/commit/a1de11f97c1ef3db3c5f6a4b7baad226c0278f7b>)
- [github\.com](<https://github.com/operately/operately/blob/1.11.0/app/lib/operately_local_media_storage/plug.ex#L9-L18>)
- [github\.com](<https://github.com/operately/operately/blob/1.11.0/app/lib/operately_web/controllers/blob_controller.ex#L5-L20>)
- [github\.com](<https://github.com/operately/operately/releases/tag/1.12.0>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/operately-before-1.12.0-stored-xss-via-local-media-storage-uploaded-files>)
