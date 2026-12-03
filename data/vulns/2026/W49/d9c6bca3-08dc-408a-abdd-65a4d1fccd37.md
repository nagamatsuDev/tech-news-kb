---
{
  "uuid": "d9c6bca3-08dc-408a-abdd-65a4d1fccd37",
  "ids": [
    "CVE-2026-62975"
  ],
  "title": "BACnet Stack is a BACnet open source protocol stack C library for embedded systems.",
  "summary": "BACnet Stack is a BACnet open source protocol stack C library for embedded systems. Prior to version 1.5.1, the RAMFS-backed FILE implementation accepts AtomicWriteFile(record-access) requests that replace existing records with caller-controlled content. If a client replaces a record with shorter data, the backend can shrink the heap allocation and then continue processing with a trailing-copy length derived from the old layout. During that replace path, the RAMFS backend computes the trailing-copy length from the old file layout, then shrinks the heap allocation, and finally uses the stale length in memmove(). As a result, the source range of that memmove() can extend beyond the end of the reallocated heap buffer, producing a heap out-of-bounds read. This issue has been patched in versions 1.5.1 and 1.6.0.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N",
  "os": [],
  "languages": [],
  "products": [
    "bacnetstack bacnet stack"
  ],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62975",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-62975"
    },
    {
      "kind": "patch",
      "url": "https://github.com/bacnet-stack/bacnet-stack/pull/1408",
      "host": "github.com",
      "label": "修正 (github.com)"
    }
  ],
  "publishedAt": "2026-11-13T19:19:32.980Z",
  "updatedAt": "2026-12-02T19:06:20.943Z",
  "firstSeenAt": "2026-12-03T21:58:32.658Z",
  "week": "2026-W49"
}
---

# BACnet Stack is a BACnet open source protocol stack C library for embedded systems\.

- **ID**: CVE\-2026\-62975
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-11-13

## 原文

BACnet Stack is a BACnet open source protocol stack C library for embedded systems\. Prior to version 1\.5\.1, the RAMFS\-backed FILE implementation accepts AtomicWriteFile\(record\-access\) requests that replace existing records with caller\-controlled content\. If a client replaces a record with shorter data, the backend can shrink the heap allocation and then continue processing with a trailing\-copy length derived from the old layout\. During that replace path, the RAMFS backend computes the trailing\-copy length from the old file layout, then shrinks the heap allocation, and finally uses the stale length in memmove\(\)\. As a result, the source range of that memmove\(\) can extend beyond the end of the reallocated heap buffer, producing a heap out\-of\-bounds read\. This issue has been patched in versions 1\.5\.1 and 1\.6\.0\.

## リンク

- [NVD CVE\-2026\-62975](<https://nvd.nist.gov/vuln/detail/CVE-2026-62975>)
- [修正 \(github\.com\)](<https://github.com/bacnet-stack/bacnet-stack/pull/1408>)
