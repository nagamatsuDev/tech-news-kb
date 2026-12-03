---
{
  "uuid": "cca00d10-0a0b-4dac-b6fb-e11cf0f0d26b",
  "ids": [
    "CVE-2026-58931"
  ],
  "title": "In updateInternal of MmsProvider.java, there is a possible permission bypass due to a confused deputy.",
  "summary": "In updateInternal of MmsProvider.java, there is a possible permission bypass due to a confused deputy. This could lead to local escalation of privilege with no additional execution privileges needed. User interaction is not needed for exploitation.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.4,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [
    "Android"
  ],
  "languages": [
    "Java/Kotlin"
  ],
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-58931",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-58931"
    }
  ],
  "publishedAt": "2026-12-01T20:19:09.463Z",
  "updatedAt": "2026-12-03T14:51:06.213Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# In updateInternal of MmsProvider\.java, there is a possible permission bypass due to a confused deputy\.

- **ID**: CVE\-2026\-58931
- **危険度**: High（重要） (CVSS 8.4)
- **OS**: Android
- **言語**: Java/Kotlin
- **公開**: 2026-12-01

## 原文

In updateInternal of MmsProvider\.java, there is a possible permission bypass due to a confused deputy\. This could lead to local escalation of privilege with no additional execution privileges needed\. User interaction is not needed for exploitation\.

## リンク

- [ベンダー発表 \(source\.android\.com\)](<https://source.android.com/docs/security/bulletin/android-17-qpr2>)
- [NVD CVE\-2026\-58931](<https://nvd.nist.gov/vuln/detail/CVE-2026-58931>)
