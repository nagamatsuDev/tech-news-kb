---
{
  "uuid": "fcbd941e-3f9a-40fb-99f2-4e8c9bee0b0a",
  "ids": [
    "CVE-2026-58890"
  ],
  "title": "In ptksa_cache_expire of ptksa_cache.c, there is a possible use-after-free due to a logic error in the code.",
  "summary": "In ptksa_cache_expire of ptksa_cache.c, there is a possible use-after-free due to a logic error in the code. This could lead to remote denial of service with no additional execution privileges needed. User interaction is not needed for exploitation.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-58890",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-58890"
    }
  ],
  "publishedAt": "2026-12-01T20:19:09.033Z",
  "updatedAt": "2026-12-03T14:50:45.163Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# In ptksa\_cache\_expire of ptksa\_cache\.c, there is a possible use\-after\-free due to a logic error in the code\.

- **ID**: CVE\-2026\-58890
- **危険度**: High（重要） (CVSS 7.5)
- **OS**: Android
- **公開**: 2026-12-01

## 原文

In ptksa\_cache\_expire of ptksa\_cache\.c, there is a possible use\-after\-free due to a logic error in the code\. This could lead to remote denial of service with no additional execution privileges needed\. User interaction is not needed for exploitation\.

## リンク

- [ベンダー発表 \(source\.android\.com\)](<https://source.android.com/docs/security/bulletin/android-17-qpr2>)
- [NVD CVE\-2026\-58890](<https://nvd.nist.gov/vuln/detail/CVE-2026-58890>)
