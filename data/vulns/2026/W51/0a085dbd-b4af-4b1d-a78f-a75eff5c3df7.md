---
{
  "uuid": "0a085dbd-b4af-4b1d-a78f-a75eff5c3df7",
  "ids": [
    "CVE-2026-145197"
  ],
  "title": "A flaw was found in GStreamer's RTSP server.",
  "summary": "A flaw was found in GStreamer's RTSP server. A race between SETUP/RECORD handling and concurrent TEARDOWN of the same session can free session media while it is still in use. A remote attacker who can open multiple connections to an affected RTSP server may crash the server and, depending on allocator state, potentially achieve code execution.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://access.redhat.com/security/cve/CVE-2026-145197",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145197",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-145197"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2592351",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.freedesktop.org/gstreamer/gstreamer/-/issues/5472",
      "host": "gitlab.freedesktop.org",
      "label": "gitlab.freedesktop.org"
    },
    {
      "kind": "reference",
      "url": "https://gstreamer.freedesktop.org/security/sa-2026-0109.html",
      "host": "gstreamer.freedesktop.org",
      "label": "gstreamer.freedesktop.org"
    }
  ],
  "publishedAt": "2026-12-17T15:23:27.453Z",
  "updatedAt": "2026-12-17T16:18:23.353Z",
  "firstSeenAt": "2026-12-18T01:55:48.051Z",
  "week": "2026-W51"
}
---

# A flaw was found in GStreamer's RTSP server\.

- **ID**: CVE\-2026\-145197
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-17

## 原文

A flaw was found in GStreamer's RTSP server\. A race between SETUP/RECORD handling and concurrent TEARDOWN of the same session can free session media while it is still in use\. A remote attacker who can open multiple connections to an affected RTSP server may crash the server and, depending on allocator state, potentially achieve code execution\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-145197>)
- [NVD CVE\-2026\-145197](<https://nvd.nist.gov/vuln/detail/CVE-2026-145197>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2592351>)
- [gitlab\.freedesktop\.org](<https://gitlab.freedesktop.org/gstreamer/gstreamer/-/issues/5472>)
- [gstreamer\.freedesktop\.org](<https://gstreamer.freedesktop.org/security/sa-2026-0109.html>)
