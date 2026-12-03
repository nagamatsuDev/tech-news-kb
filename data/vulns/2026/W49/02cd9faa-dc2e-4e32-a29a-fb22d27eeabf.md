---
{
  "uuid": "02cd9faa-dc2e-4e32-a29a-fb22d27eeabf",
  "ids": [
    "CVE-2026-58850"
  ],
  "title": "In processCompletedInputFrame of HeicCompositeStream.cpp, there is a possible out-of-bounds write due to a missing bounds check.",
  "summary": "In processCompletedInputFrame of HeicCompositeStream.cpp, there is a possible out-of-bounds write due to a missing bounds check. This could lead to local escalation of privilege with no additional execution privileges needed. User interaction is not needed for exploitation.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.4,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [
    "Android"
  ],
  "languages": [],
  "products": [
    "google android"
  ],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://source.android.com/docs/security/bulletin/android-17-qpr2",
      "host": "source.android.com",
      "label": "ベンダー発表 (source.android.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-58850",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-58850"
    }
  ],
  "publishedAt": "2026-12-01T20:19:07.713Z",
  "updatedAt": "2026-12-03T18:01:34.650Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# In processCompletedInputFrame of HeicCompositeStream\.cpp, there is a possible out\-of\-bounds write due to a missing bounds check\.

- **ID**: CVE\-2026\-58850
- **危険度**: High（重要） (CVSS 8.4)
- **OS**: Android
- **公開**: 2026-12-01

## 原文

In processCompletedInputFrame of HeicCompositeStream\.cpp, there is a possible out\-of\-bounds write due to a missing bounds check\. This could lead to local escalation of privilege with no additional execution privileges needed\. User interaction is not needed for exploitation\.

## リンク

- [ベンダー発表 \(source\.android\.com\)](<https://source.android.com/docs/security/bulletin/android-17-qpr2>)
- [NVD CVE\-2026\-58850](<https://nvd.nist.gov/vuln/detail/CVE-2026-58850>)
