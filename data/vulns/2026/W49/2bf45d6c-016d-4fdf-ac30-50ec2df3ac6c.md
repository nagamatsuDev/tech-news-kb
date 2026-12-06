---
{
  "uuid": "2bf45d6c-016d-4fdf-ac30-50ec2df3ac6c",
  "ids": [
    "CVE-2026-139198"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nceph: wait for pending fscache write in write_folio_nounlock()\n\nwrit...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nceph: wait for pending fscache write in write_folio_nounlock()\n\nwrite_folio_nounlock() marks the folio with PG_private_2 via\nceph_set_page_fscache() and starts an async write to the cache via\nceph_fscache_write_to_cache(). PG_private_2 is only cleared once that\nwrite completes.\n\nIf the OSD write fails, the error paths return without waiting for the\ncache write. On retry, ceph_find_incompatible() would wait for\nwriteback, but not for PG_private_2, before calling\nwrite_folio_nounlock() again, which would trip the VM_BUG_ON_FOLIO() in\nfolio_start_private_2().\n\nWait for any pending cache write before starting writeback on the\nfolio. Do so before bumping the writeback congestion count and\nallocating the possibly mempool-backed OSD request, so that a thread\nsleeping on the cache I/O does not hold either while it waits.\nAdd ceph_folio_wait_fscache(), a wrapper for folio_wait_private_2(), and\nuse it.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7,
  "cvssVector": "CVSS:3.1/AV:L/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H",
  "os": [
    "Linux"
  ],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139198",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-139198"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/3f7655f0d9186656c6f1cbc012a39c866d4aaabf",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/50144d879dd560f8159bd2693c27117682831cea",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/76092760d5ffbee39f3251f46debd3467a47d796",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/850226ae87280649d4bb91f0c23c477df952a9c2",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/ae64bc161e68feb6b83a331db45af372e02f3470",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-11-30T14:18:39.387Z",
  "updatedAt": "2026-12-06T01:17:14.400Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: ceph\: wait for pending fscache write in write\_folio\_nounlock\(\) writ\.\.\.

- **ID**: CVE\-2026\-139198
- **危険度**: High（重要） (CVSS 7.0)
- **OS**: Linux
- **公開**: 2026-11-30

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
ceph\: wait for pending fscache write in write\_folio\_nounlock\(\)
  
write\_folio\_nounlock\(\) marks the folio with PG\_private\_2 via  
ceph\_set\_page\_fscache\(\) and starts an async write to the cache via  
ceph\_fscache\_write\_to\_cache\(\)\. PG\_private\_2 is only cleared once that  
write completes\.
  
If the OSD write fails, the error paths return without waiting for the  
cache write\. On retry, ceph\_find\_incompatible\(\) would wait for  
writeback, but not for PG\_private\_2, before calling  
write\_folio\_nounlock\(\) again, which would trip the VM\_BUG\_ON\_FOLIO\(\) in  
folio\_start\_private\_2\(\)\.
  
Wait for any pending cache write before starting writeback on the  
folio\. Do so before bumping the writeback congestion count and  
allocating the possibly mempool\-backed OSD request, so that a thread  
sleeping on the cache I/O does not hold either while it waits\.  
Add ceph\_folio\_wait\_fscache\(\), a wrapper for folio\_wait\_private\_2\(\), and  
use it\.

## リンク

- [NVD CVE\-2026\-139198](<https://nvd.nist.gov/vuln/detail/CVE-2026-139198>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/3f7655f0d9186656c6f1cbc012a39c866d4aaabf>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/50144d879dd560f8159bd2693c27117682831cea>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/76092760d5ffbee39f3251f46debd3467a47d796>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/850226ae87280649d4bb91f0c23c477df952a9c2>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/ae64bc161e68feb6b83a331db45af372e02f3470>)
