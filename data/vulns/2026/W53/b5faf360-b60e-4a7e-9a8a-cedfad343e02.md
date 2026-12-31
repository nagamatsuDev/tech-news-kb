---
{
  "uuid": "b5faf360-b60e-4a7e-9a8a-cedfad343e02",
  "ids": [
    "CVE-2026-161667"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nmemstick: rtsx_usb_ms: disable poll_card work on removal\n\nrtsx_usb_m...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nmemstick: rtsx_usb_ms: disable poll_card work on removal\n\nrtsx_usb_ms_drv_remove() sets host->eject and cancels poll_card, but a\nconcurrent rtsx_usb_ms_set_param() that already read eject as false\ncan queue the work after the cancel. Its callers, memstick_check() and\nms_block error recovery, are stopped only by the later\nmemstick_remove_host(). The delayed work can therefore run after\nmemstick_free_host() frees the host.\n\nUse disable_delayed_work_sync() to drain the work and reject later\nqueueing. Probe initializes fresh work on rebind.\n\nFound by a static analysis tool under development.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.8,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161667",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-161667"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/42950bfb484bc13203b4bf2a46fc0ff6a838a19c",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/480fda1671aedc2e9ad14f167ab2030b564fae41",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/b3aebfc62ab0efef6c57034ab635dec8b7b30663",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/bd88b7e73d2cfcc3e092c395cc879a14c85ba684",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-12-29T16:20:11.070Z",
  "updatedAt": "2026-12-30T14:21:01.203Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: memstick\: rtsx\_usb\_ms\: disable poll\_card work on removal rtsx\_usb\_m\.\.\.

- **ID**: CVE\-2026\-161667
- **危険度**: High（重要） (CVSS 7.8)
- **OS**: Linux
- **公開**: 2026-12-29

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
memstick\: rtsx\_usb\_ms\: disable poll\_card work on removal
  
rtsx\_usb\_ms\_drv\_remove\(\) sets host\-&gt;eject and cancels poll\_card, but a  
concurrent rtsx\_usb\_ms\_set\_param\(\) that already read eject as false  
can queue the work after the cancel\. Its callers, memstick\_check\(\) and  
ms\_block error recovery, are stopped only by the later  
memstick\_remove\_host\(\)\. The delayed work can therefore run after  
memstick\_free\_host\(\) frees the host\.
  
Use disable\_delayed\_work\_sync\(\) to drain the work and reject later  
queueing\. Probe initializes fresh work on rebind\.
  
Found by a static analysis tool under development\.

## リンク

- [NVD CVE\-2026\-161667](<https://nvd.nist.gov/vuln/detail/CVE-2026-161667>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/42950bfb484bc13203b4bf2a46fc0ff6a838a19c>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/480fda1671aedc2e9ad14f167ab2030b564fae41>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/b3aebfc62ab0efef6c57034ab635dec8b7b30663>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/bd88b7e73d2cfcc3e092c395cc879a14c85ba684>)
