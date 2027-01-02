---
{
  "uuid": "4dcf92e9-ec86-46b7-acdb-d836f6acf17a",
  "ids": [
    "CVE-2026-163924"
  ],
  "title": "jmal-cloud-server before 2.16.11 contains an authorization bypass vulnerability in OssController presign endpoints that lack permission a...",
  "summary": "jmal-cloud-server before 2.16.11 contains an authorization bypass vulnerability in OssController presign endpoints that lack permission annotations and ownership checks on objectName. Authenticated attackers can request presigned upload and download URLs signed with another user's OSS credentials to read and write objects in that user's storage.",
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
      "url": "https://github.com/jamebal/jmal-cloud-server/security/advisories/GHSA-378h-4fr7-vrpr",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-163924",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-163924"
    },
    {
      "kind": "patch",
      "url": "https://github.com/jamebal/jmal-cloud-server/commit/b0ada561fc58f315347ef1024b0ef643fbd38ee6",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/jamebal/jmal-cloud-server/blob/v2.16.10/src/main/java/com/jmal/clouddisk/acpect/PermissionAspect.java#L40-L47",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/jamebal/jmal-cloud-server/blob/v2.16.10/src/main/java/com/jmal/clouddisk/oss/web/OssController.java#L78-L144",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/jamebal/jmal-cloud-server/releases/tag/v2.16.11",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/CVE-2026-163924",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2027-01-01T17:17:38.640Z",
  "updatedAt": "2027-01-01T17:17:38.640Z",
  "firstSeenAt": "2027-01-02T03:04:45.969Z",
  "week": "2026-W53"
}
---

# jmal\-cloud\-server before 2\.16\.11 contains an authorization bypass vulnerability in OssController presign endpoints that lack permission a\.\.\.

- **ID**: CVE\-2026\-163924
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2027-01-01

## 原文

jmal\-cloud\-server before 2\.16\.11 contains an authorization bypass vulnerability in OssController presign endpoints that lack permission annotations and ownership checks on objectName\. Authenticated attackers can request presigned upload and download URLs signed with another user's OSS credentials to read and write objects in that user's storage\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/jamebal/jmal-cloud-server/security/advisories/GHSA-378h-4fr7-vrpr>)
- [NVD CVE\-2026\-163924](<https://nvd.nist.gov/vuln/detail/CVE-2026-163924>)
- [修正 \(github\.com\)](<https://github.com/jamebal/jmal-cloud-server/commit/b0ada561fc58f315347ef1024b0ef643fbd38ee6>)
- [github\.com](<https://github.com/jamebal/jmal-cloud-server/blob/v2.16.10/src/main/java/com/jmal/clouddisk/acpect/PermissionAspect.java#L40-L47>)
- [github\.com](<https://github.com/jamebal/jmal-cloud-server/blob/v2.16.10/src/main/java/com/jmal/clouddisk/oss/web/OssController.java#L78-L144>)
- [github\.com](<https://github.com/jamebal/jmal-cloud-server/releases/tag/v2.16.11>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/CVE-2026-163924>)
