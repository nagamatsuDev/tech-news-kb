---
{
  "uuid": "9a4c478e-cc16-4dda-8bac-9faeef5987d3",
  "ids": [
    "CVE-2026-136829"
  ],
  "title": "Use of Non-Canonical URL Paths for Authorization Decisions in the password-reset session check in Apache OFBiz 24.09 before 24.09.09 on a...",
  "summary": "Use of Non-Canonical URL Paths for Authorization Decisions in the password-reset session check in Apache OFBiz 24.09 before 24.09.09 on all platforms allows an attacker holding a valid password-reset token for an account to render other views with that account's permissions, without changing its password, via a view name appended to the passwordChange, updatePassword or logout request path. Users are recommended to upgrade to version 24.09.09, which fixes this issue.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N",
  "os": [],
  "languages": [],
  "products": [
    "apache ofbiz"
  ],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://lists.apache.org/thread.html/8s8jf9kgtncwdnoqdmyw4m2yhnrgog98",
      "host": "lists.apache.org",
      "label": "ベンダー発表 (lists.apache.org)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-136829",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-136829"
    }
  ],
  "publishedAt": "2026-12-03T20:17:39.810Z",
  "updatedAt": "2026-12-08T22:19:23.223Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W49"
}
---

# Use of Non\-Canonical URL Paths for Authorization Decisions in the password\-reset session check in Apache OFBiz 24\.09 before 24\.09\.09 on a\.\.\.

- **ID**: CVE\-2026\-136829
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-03

## 原文

Use of Non\-Canonical URL Paths for Authorization Decisions in the password\-reset session check in Apache OFBiz 24\.09 before 24\.09\.09 on all platforms allows an attacker holding a valid password\-reset token for an account to render other views with that account's permissions, without changing its password, via a view name appended to the passwordChange, updatePassword or logout request path\. Users are recommended to upgrade to version 24\.09\.09, which fixes this issue\.

## リンク

- [ベンダー発表 \(lists\.apache\.org\)](<https://lists.apache.org/thread.html/8s8jf9kgtncwdnoqdmyw4m2yhnrgog98>)
- [NVD CVE\-2026\-136829](<https://nvd.nist.gov/vuln/detail/CVE-2026-136829>)
