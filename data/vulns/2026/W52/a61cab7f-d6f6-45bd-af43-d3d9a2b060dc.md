---
{
  "uuid": "a61cab7f-d6f6-45bd-af43-d3d9a2b060dc",
  "ids": [
    "CVE-2026-151692"
  ],
  "title": "Improper Input Validation vulnerability in Apache NimBLE controller in the central role.",
  "summary": "Improper Input Validation vulnerability in Apache NimBLE controller in the central role.\n\nThe controller answered an LL_PAUSE_ENC_RSP PDU that it did not request and, during key refresh, accepted other PDUs after LL_PAUSE_ENC_RSP was received, which could schedule an encryption restart while no encryption procedure was in progress. It also stored the parameters of a received LL_CONNECTION_PARAM_REQ before validating them, so a request rejected later could change a connection update that was already queued, including setting the connection interval to 0. A connected peer could trigger an assertion or make the link layer stop progressing, resulting in a device reset or hang (denial of service). No pairing is required. This issue requires the controller to be used in the central role.\n\nThis issue affects Apache NimBLE: through 1.10.0.\n\nUsers are recommended to upgrade to version 1.11.0, which fixes the issue.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151692",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151692"
    },
    {
      "kind": "patch",
      "url": "https://github.com/apache/mynewt-nimble/commit/007bd2d18117000c476c6f18406d1164d134c596",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/apache/mynewt-nimble/commit/607a6763e152e07e8997aef3ae40c78320c359ed",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/apache/mynewt-nimble/commit/fa378fb9616a772fc86919ff7f6c7d49e42e319b",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread/xfhv4c2t603nqklzplftfxswbdck9z6v",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-22T12:19:20.387Z",
  "updatedAt": "2026-12-29T15:18:11.037Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W52"
}
---

# Improper Input Validation vulnerability in Apache NimBLE controller in the central role\.

- **ID**: CVE\-2026\-151692
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-22

## 原文

Improper Input Validation vulnerability in Apache NimBLE controller in the central role\.
  
The controller answered an LL\_PAUSE\_ENC\_RSP PDU that it did not request and, during key refresh, accepted other PDUs after LL\_PAUSE\_ENC\_RSP was received, which could schedule an encryption restart while no encryption procedure was in progress\. It also stored the parameters of a received LL\_CONNECTION\_PARAM\_REQ before validating them, so a request rejected later could change a connection update that was already queued, including setting the connection interval to 0\. A connected peer could trigger an assertion or make the link layer stop progressing, resulting in a device reset or hang \(denial of service\)\. No pairing is required\. This issue requires the controller to be used in the central role\.
  
This issue affects Apache NimBLE\: through 1\.10\.0\.
  
Users are recommended to upgrade to version 1\.11\.0, which fixes the issue\.

## リンク

- [NVD CVE\-2026\-151692](<https://nvd.nist.gov/vuln/detail/CVE-2026-151692>)
- [修正 \(github\.com\)](<https://github.com/apache/mynewt-nimble/commit/007bd2d18117000c476c6f18406d1164d134c596>)
- [修正 \(github\.com\)](<https://github.com/apache/mynewt-nimble/commit/607a6763e152e07e8997aef3ae40c78320c359ed>)
- [修正 \(github\.com\)](<https://github.com/apache/mynewt-nimble/commit/fa378fb9616a772fc86919ff7f6c7d49e42e319b>)
- [lists\.apache\.org](<https://lists.apache.org/thread/xfhv4c2t603nqklzplftfxswbdck9z6v>)
