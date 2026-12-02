---
{
  "uuid": "0fed2a02-5acc-43ce-a72d-2acdb899ba2b",
  "ids": [
    "CVE-2026-136230"
  ],
  "title": "When a CardDAV address book was accessed through an HTTP proxy that requested authentication, Thunderbird could answer the proxy with the...",
  "summary": "When a CardDAV address book was accessed through an HTTP proxy that requested authentication, Thunderbird could answer the proxy with the CardDAV server's username and password. This affected both setting up a new address book and syncing existing ones, where a saved password could be sent without any user interaction. A malicious or compromised proxy could use this to obtain the address book credentials, even for address books served over HTTPS. This vulnerability was fixed in Thunderbird 161 and Thunderbird 153.8.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-136230",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-136230"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.mozilla.org/show_bug.cgi?id=2088516",
      "host": "bugzilla.mozilla.org",
      "label": "bugzilla.mozilla.org"
    },
    {
      "kind": "reference",
      "url": "https://www.mozilla.org/security/advisories/mfsa2026-134/",
      "host": "www.mozilla.org",
      "label": "www.mozilla.org"
    },
    {
      "kind": "reference",
      "url": "https://www.mozilla.org/security/advisories/mfsa2026-135/",
      "host": "www.mozilla.org",
      "label": "www.mozilla.org"
    }
  ],
  "publishedAt": "2026-11-24T16:18:18.023Z",
  "updatedAt": "2026-12-01T20:18:45.200Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W48"
}
---

# When a CardDAV address book was accessed through an HTTP proxy that requested authentication, Thunderbird could answer the proxy with the\.\.\.

- **ID**: CVE\-2026\-136230
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-11-24

## 原文

When a CardDAV address book was accessed through an HTTP proxy that requested authentication, Thunderbird could answer the proxy with the CardDAV server's username and password\. This affected both setting up a new address book and syncing existing ones, where a saved password could be sent without any user interaction\. A malicious or compromised proxy could use this to obtain the address book credentials, even for address books served over HTTPS\. This vulnerability was fixed in Thunderbird 161 and Thunderbird 153\.8\.

## リンク

- [NVD CVE\-2026\-136230](<https://nvd.nist.gov/vuln/detail/CVE-2026-136230>)
- [bugzilla\.mozilla\.org](<https://bugzilla.mozilla.org/show_bug.cgi?id=2088516>)
- [www\.mozilla\.org](<https://www.mozilla.org/security/advisories/mfsa2026-134/>)
- [www\.mozilla\.org](<https://www.mozilla.org/security/advisories/mfsa2026-135/>)
