---
{
  "uuid": "a41f4cb5-bae6-44cf-8cda-ccc3721ad23a",
  "ids": [
    "CVE-2026-158264"
  ],
  "title": "cdrkit through 1.1.11 contains a global buffer overflow vulnerability in the parse_rr() function of isoinfo that allows attackers to over...",
  "summary": "cdrkit through 1.1.11 contains a global buffer overflow vulnerability in the parse_rr() function of isoinfo that allows attackers to overwrite adjacent global data by supplying oversized Rock Ridge NM records. Attackers can craft an ISO 9660 image with NM records, including via CE continuation areas, that corrupt program state or crash isoinfo when listed with -R.",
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
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-158264",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-158264"
    },
    {
      "kind": "reference",
      "url": "https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1157788",
      "host": "bugs.debian.org",
      "label": "bugs.debian.org"
    },
    {
      "kind": "reference",
      "url": "https://salsa.debian.org/debian/cdrkit/-/blob/upstream/1.1.11/genisoimage/diag/isoinfo.c#L404-L412",
      "host": "salsa.debian.org",
      "label": "salsa.debian.org"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/cdrkit-through-1.1.11-isoinfo-global-buffer-overflow-via-rock-ridge-nm-record",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-22T23:18:34.870Z",
  "updatedAt": "2026-12-22T23:18:34.870Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# cdrkit through 1\.1\.11 contains a global buffer overflow vulnerability in the parse\_rr\(\) function of isoinfo that allows attackers to over\.\.\.

- **ID**: CVE\-2026\-158264
- **危険度**: High（重要） (CVSS 7.8)
- **公開**: 2026-12-22

## 原文

cdrkit through 1\.1\.11 contains a global buffer overflow vulnerability in the parse\_rr\(\) function of isoinfo that allows attackers to overwrite adjacent global data by supplying oversized Rock Ridge NM records\. Attackers can craft an ISO 9660 image with NM records, including via CE continuation areas, that corrupt program state or crash isoinfo when listed with \-R\.

## リンク

- [NVD CVE\-2026\-158264](<https://nvd.nist.gov/vuln/detail/CVE-2026-158264>)
- [bugs\.debian\.org](<https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1157788>)
- [salsa\.debian\.org](<https://salsa.debian.org/debian/cdrkit/-/blob/upstream/1.1.11/genisoimage/diag/isoinfo.c#L404-L412>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/cdrkit-through-1.1.11-isoinfo-global-buffer-overflow-via-rock-ridge-nm-record>)
