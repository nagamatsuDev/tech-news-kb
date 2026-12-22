---
{
  "uuid": "b4bf7add-f2da-48be-83ab-dfe0c493125d",
  "ids": [
    "CVE-2026-151237"
  ],
  "title": "A flaw was found in Evince.",
  "summary": "A flaw was found in Evince. The incomplete fix for CVE-2026-46529 quoted attacker-influenced values passed to ev_spawn(), but g_app_info_create_from_commandline() still expands desktop-entry field codes such as %f before argument splitting, even inside quotes. A crafted document can cause the document path to be substituted unquoted and split into additional arguments when the path contains spaces, enabling argument injection when a user clicks a malicious link.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.8,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "url": "https://access.redhat.com/errata/RHSA-2026:116919",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/errata/RHSA-2026:120687",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/security/cve/CVE-2026-151237",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151237",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151237"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2597839",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    },
    {
      "kind": "reference",
      "url": "https://download.gnome.org/sources/evince/48/evince-48.5.news",
      "host": "download.gnome.org",
      "label": "download.gnome.org"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.gnome.org/GNOME/evince/-/commit/cf6dfa30d",
      "host": "gitlab.gnome.org",
      "label": "gitlab.gnome.org"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.gnome.org/GNOME/evince/-/issues/2153",
      "host": "gitlab.gnome.org",
      "label": "gitlab.gnome.org"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.gnome.org/GNOME/evince/-/work_items/2153",
      "host": "gitlab.gnome.org",
      "label": "gitlab.gnome.org"
    }
  ],
  "publishedAt": "2026-12-14T12:17:46.917Z",
  "updatedAt": "2026-12-21T23:18:58.933Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# A flaw was found in Evince\.

- **ID**: CVE\-2026\-151237
- **危険度**: High（重要） (CVSS 7.8)
- **公開**: 2026-12-14

## 原文

A flaw was found in Evince\. The incomplete fix for CVE\-2026\-46529 quoted attacker\-influenced values passed to ev\_spawn\(\), but g\_app\_info\_create\_from\_commandline\(\) still expands desktop\-entry field codes such as %f before argument splitting, even inside quotes\. A crafted document can cause the document path to be substituted unquoted and split into additional arguments when the path contains spaces, enabling argument injection when a user clicks a malicious link\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:116919>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:120687>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-151237>)
- [NVD CVE\-2026\-151237](<https://nvd.nist.gov/vuln/detail/CVE-2026-151237>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2597839>)
- [download\.gnome\.org](<https://download.gnome.org/sources/evince/48/evince-48.5.news>)
- [gitlab\.gnome\.org](<https://gitlab.gnome.org/GNOME/evince/-/commit/cf6dfa30d>)
- [gitlab\.gnome\.org](<https://gitlab.gnome.org/GNOME/evince/-/issues/2153>)
- [gitlab\.gnome\.org](<https://gitlab.gnome.org/GNOME/evince/-/work_items/2153>)
