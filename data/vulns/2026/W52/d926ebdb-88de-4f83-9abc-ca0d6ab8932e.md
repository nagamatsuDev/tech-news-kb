---
{
  "uuid": "d926ebdb-88de-4f83-9abc-ca0d6ab8932e",
  "ids": [
    "CVE-2026-125421"
  ],
  "title": "Missing Release of Memory after Effective Lifetime vulnerability in Apache NimBLE host ATT server.",
  "summary": "Missing Release of Memory after Effective Lifetime vulnerability in Apache NimBLE host ATT server.\n\nThe host leaked a buffer for every malformed ATT Multiple Handle Value Notification. A connected, unauthenticated peer could exhaust the shared buffer pool, stopping communication on all connections (denial of service). This issue requires support for Multiple Handle Value Notifications (BLE_ATT_SVR_NOTIFY_MULTI, enabled by default with BLE_VERSION 52 or newer).\n\nThis issue affects Apache NimBLE: through 1.10.0.\n\nUsers are recommended to upgrade to version 1.11.0, which fixes the issue.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-125421",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-125421"
    },
    {
      "kind": "patch",
      "url": "https://github.com/apache/mynewt-nimble/commit/d44c8018aee8d4c8e345cbc269eaec459953367f",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread/gpxpsxblf098fh9mdjswxj80dhkl3vyb",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-22T12:19:19.640Z",
  "updatedAt": "2026-12-22T19:18:15.593Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# Missing Release of Memory after Effective Lifetime vulnerability in Apache NimBLE host ATT server\.

- **ID**: CVE\-2026\-125421
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-22

## 原文

Missing Release of Memory after Effective Lifetime vulnerability in Apache NimBLE host ATT server\.
  
The host leaked a buffer for every malformed ATT Multiple Handle Value Notification\. A connected, unauthenticated peer could exhaust the shared buffer pool, stopping communication on all connections \(denial of service\)\. This issue requires support for Multiple Handle Value Notifications \(BLE\_ATT\_SVR\_NOTIFY\_MULTI, enabled by default with BLE\_VERSION 52 or newer\)\.
  
This issue affects Apache NimBLE\: through 1\.10\.0\.
  
Users are recommended to upgrade to version 1\.11\.0, which fixes the issue\.

## リンク

- [NVD CVE\-2026\-125421](<https://nvd.nist.gov/vuln/detail/CVE-2026-125421>)
- [修正 \(github\.com\)](<https://github.com/apache/mynewt-nimble/commit/d44c8018aee8d4c8e345cbc269eaec459953367f>)
- [lists\.apache\.org](<https://lists.apache.org/thread/gpxpsxblf098fh9mdjswxj80dhkl3vyb>)
