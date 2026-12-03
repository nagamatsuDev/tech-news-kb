---
{
  "uuid": "a905bdee-9dad-4160-ae6a-a8100bece4e1",
  "ids": [
    "CVE-2026-45530"
  ],
  "title": "In ParseManifest of apex_manifest.cpp, there is a possible permission bypass due to improper input validation.",
  "summary": "In ParseManifest of apex_manifest.cpp, there is a possible permission bypass due to improper input validation. This could lead to local escalation of privilege with no additional execution privileges needed. User interaction is not needed for exploitation.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-45530",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-45530"
    }
  ],
  "publishedAt": "2026-12-01T20:19:04.023Z",
  "updatedAt": "2026-12-03T17:59:59.207Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# In ParseManifest of apex\_manifest\.cpp, there is a possible permission bypass due to improper input validation\.

- **ID**: CVE\-2026\-45530
- **危険度**: High（重要） (CVSS 8.4)
- **OS**: Android
- **公開**: 2026-12-01

## 原文

In ParseManifest of apex\_manifest\.cpp, there is a possible permission bypass due to improper input validation\. This could lead to local escalation of privilege with no additional execution privileges needed\. User interaction is not needed for exploitation\.

## リンク

- [ベンダー発表 \(source\.android\.com\)](<https://source.android.com/docs/security/bulletin/android-17-qpr2>)
- [NVD CVE\-2026\-45530](<https://nvd.nist.gov/vuln/detail/CVE-2026-45530>)
