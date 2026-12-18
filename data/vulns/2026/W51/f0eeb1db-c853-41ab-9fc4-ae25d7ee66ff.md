---
{
  "uuid": "f0eeb1db-c853-41ab-9fc4-ae25d7ee66ff",
  "ids": [
    "CVE-2026-154354"
  ],
  "title": "nomarch through 1.4 contains an out-of-bounds write vulnerability in readlzw.c that allows attackers to corrupt memory by supplying an un...",
  "summary": "nomarch through 1.4 contains an out-of-bounds write vulnerability in readlzw.c that allows attackers to corrupt memory by supplying an unchecked maxstr value for method 127 archive members. Attackers can craft a .arc or .ark archive whose first compressed byte is 30 or more, overflowing the st_chr array when a user lists, tests, or extracts it, causing crashes or potential code execution.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-154354",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-154354"
    },
    {
      "kind": "reference",
      "url": "https://bugs.debian.org/1157860",
      "host": "bugs.debian.org",
      "label": "bugs.debian.org"
    },
    {
      "kind": "reference",
      "url": "https://sources.debian.org/src/nomarch/1.4-5.1/readlzw.c/#L280-L296",
      "host": "sources.debian.org",
      "label": "sources.debian.org"
    },
    {
      "kind": "reference",
      "url": "https://sources.debian.org/src/nomarch/1.4-5.1/readlzw.c/#L92-L93",
      "host": "sources.debian.org",
      "label": "sources.debian.org"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/nomarch-through-1.4-out-of-bounds-write-via-convert-lzw-dynamic-maxstr",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    },
    {
      "kind": "reference",
      "url": "https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1157860",
      "host": "bugs.debian.org",
      "label": "bugs.debian.org"
    }
  ],
  "publishedAt": "2026-12-16T18:19:20.327Z",
  "updatedAt": "2026-12-17T22:04:00.777Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# nomarch through 1\.4 contains an out\-of\-bounds write vulnerability in readlzw\.c that allows attackers to corrupt memory by supplying an un\.\.\.

- **ID**: CVE\-2026\-154354
- **危険度**: High（重要） (CVSS 7.8)
- **公開**: 2026-12-16

## 原文

nomarch through 1\.4 contains an out\-of\-bounds write vulnerability in readlzw\.c that allows attackers to corrupt memory by supplying an unchecked maxstr value for method 127 archive members\. Attackers can craft a \.arc or \.ark archive whose first compressed byte is 30 or more, overflowing the st\_chr array when a user lists, tests, or extracts it, causing crashes or potential code execution\.

## リンク

- [NVD CVE\-2026\-154354](<https://nvd.nist.gov/vuln/detail/CVE-2026-154354>)
- [bugs\.debian\.org](<https://bugs.debian.org/1157860>)
- [sources\.debian\.org](<https://sources.debian.org/src/nomarch/1.4-5.1/readlzw.c/#L280-L296>)
- [sources\.debian\.org](<https://sources.debian.org/src/nomarch/1.4-5.1/readlzw.c/#L92-L93>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/nomarch-through-1.4-out-of-bounds-write-via-convert-lzw-dynamic-maxstr>)
- [bugs\.debian\.org](<https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1157860>)
