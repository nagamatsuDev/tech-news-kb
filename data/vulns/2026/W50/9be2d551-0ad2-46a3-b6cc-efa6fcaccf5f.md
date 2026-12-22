---
{
  "uuid": "9be2d551-0ad2-46a3-b6cc-efa6fcaccf5f",
  "ids": [
    "CVE-2026-147411"
  ],
  "title": "Netty's STOMP codec (netty-codec-stomp) is vulnerable to denial of service through excessive CPU consumption during repeated STOMP header...",
  "summary": "Netty's STOMP codec (netty-codec-stomp) is vulnerable to denial of service through excessive CPU consumption during repeated STOMP header parsing. A remote peer can send crafted STOMP frames such that the time spent parsing headers on the decoding thread grows superlinearly with the input, starving event loops and degrading or stalling other connections served by the same thread. No authentication or special privileges are required beyond the ability to send STOMP frames to the application.\n\nAffected are users of netty-codec-stomp versions up to and including 4.1.141.Final and from 4.2.0.Final through 4.2.21.Final. The issue is fixed in 4.1.142.Final and 4.2.22.Final. The upstream advisory did not include a summary text; this description is based on the advisory title, its CVSS vector (CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H) and CWE-400.",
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
      "kind": "vendor",
      "url": "https://access.redhat.com/errata/RHSA-2026:120604",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/security/cve/CVE-2026-147411",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://github.com/netty/netty/security/advisories/GHSA-45h7-34qq-rc6g",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147411",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-147411"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2593152",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    }
  ],
  "publishedAt": "2026-12-09T09:18:16.023Z",
  "updatedAt": "2026-12-21T18:19:52.127Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# Netty's STOMP codec \(netty\-codec\-stomp\) is vulnerable to denial of service through excessive CPU consumption during repeated STOMP header\.\.\.

- **ID**: CVE\-2026\-147411
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-09

## 原文

Netty's STOMP codec \(netty\-codec\-stomp\) is vulnerable to denial of service through excessive CPU consumption during repeated STOMP header parsing\. A remote peer can send crafted STOMP frames such that the time spent parsing headers on the decoding thread grows superlinearly with the input, starving event loops and degrading or stalling other connections served by the same thread\. No authentication or special privileges are required beyond the ability to send STOMP frames to the application\.
  
Affected are users of netty\-codec\-stomp versions up to and including 4\.1\.141\.Final and from 4\.2\.0\.Final through 4\.2\.21\.Final\. The issue is fixed in 4\.1\.142\.Final and 4\.2\.22\.Final\. The upstream advisory did not include a summary text; this description is based on the advisory title, its CVSS vector \(CVSS\:3\.1/AV\:N/AC\:L/PR\:N/UI\:N/S\:U/C\:N/I\:N/A\:H\) and CWE\-400\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:120604>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-147411>)
- [ベンダー発表 \(github\.com\)](<https://github.com/netty/netty/security/advisories/GHSA-45h7-34qq-rc6g>)
- [NVD CVE\-2026\-147411](<https://nvd.nist.gov/vuln/detail/CVE-2026-147411>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2593152>)
