---
{
  "uuid": "a5d335eb-7de9-4522-b0dd-dca711bdda3d",
  "ids": [
    "CVE-2026-142705"
  ],
  "title": "Release 0.77.4 added two gRPC methods for the remote filestore, FSWriteBuffer and FSDelete.",
  "summary": "Release 0.77.4 added two gRPC methods for the remote filestore, FSWriteBuffer and FSDelete. Their permission check lists READ_RESULTS next to DATASTORE_ACCESS, and checkToken treats the listed permissions as alternatives. A principal that only has READ_RESULTS, such as an API client certificate with the reader role, can therefore write, overwrite and delete files in the server's filestore.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.7,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:C/C:H/I:H/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142705",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142705"
    },
    {
      "kind": "patch",
      "url": "https://github.com/Velocidex/velociraptor/commit/fafeadfa6af530eb9d009d8a9e8198fcdf2383a2",
      "host": "github.com",
      "label": "修正 (github.com)"
    }
  ],
  "publishedAt": "2026-12-18T00:17:46.687Z",
  "updatedAt": "2026-12-18T18:18:54.350Z",
  "firstSeenAt": "2026-12-18T01:55:48.051Z",
  "week": "2026-W51"
}
---

# Release 0\.77\.4 added two gRPC methods for the remote filestore, FSWriteBuffer and FSDelete\.

- **ID**: CVE\-2026\-142705
- **危険度**: High（重要） (CVSS 8.7)
- **公開**: 2026-12-18

## 原文

Release 0\.77\.4 added two gRPC methods for the remote filestore, FSWriteBuffer and FSDelete\. Their permission check lists READ\_RESULTS next to DATASTORE\_ACCESS, and checkToken treats the listed permissions as alternatives\. A principal that only has READ\_RESULTS, such as an API client certificate with the reader role, can therefore write, overwrite and delete files in the server's filestore\.

## リンク

- [NVD CVE\-2026\-142705](<https://nvd.nist.gov/vuln/detail/CVE-2026-142705>)
- [修正 \(github\.com\)](<https://github.com/Velocidex/velociraptor/commit/fafeadfa6af530eb9d009d8a9e8198fcdf2383a2>)
