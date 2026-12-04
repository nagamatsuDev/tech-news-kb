---
{
  "uuid": "749dcb7f-3ccc-47be-ae9c-98268e07effc",
  "ids": [
    "CVE-2026-142901"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nHID: logitech-hidpp: cancel reset_hi_res_work on probe failure\n\nThe ...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nHID: logitech-hidpp: cancel reset_hi_res_work on probe failure\n\nThe probe error path cancels hidpp->work before freeing the HID++ device\ndata, but does not cancel reset_hi_res_work.\n\nreset_hi_res_work can be scheduled while probing the device. If probe\nsubsequently fails, the work can run after the driver data has been\nfreed.\n\nCancel reset_hi_res_work in the probe error path to prevent a potential\nuse-after-free.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:A/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142901",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142901"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/0be03caba6c002385e74d60be934b961aa5e88dc",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/416b15ca5586a15d937952ea35fae53cae622825",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/be112ea29b4cd447c5ba05962fea7de5c0a6d521",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/f0fe24c400d36dd3aa2527ebb9193cc19ab96957",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-12-03T04:18:29.543Z",
  "updatedAt": "2026-12-04T04:17:30.103Z",
  "firstSeenAt": "2026-12-04T11:25:46.745Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: HID\: logitech\-hidpp\: cancel reset\_hi\_res\_work on probe failure The \.\.\.

- **ID**: CVE\-2026\-142901
- **危険度**: High（重要） (CVSS 7.5)
- **OS**: Linux
- **公開**: 2026-12-03

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
HID\: logitech\-hidpp\: cancel reset\_hi\_res\_work on probe failure
  
The probe error path cancels hidpp\-&gt;work before freeing the HID\+\+ device  
data, but does not cancel reset\_hi\_res\_work\.
  
reset\_hi\_res\_work can be scheduled while probing the device\. If probe  
subsequently fails, the work can run after the driver data has been  
freed\.
  
Cancel reset\_hi\_res\_work in the probe error path to prevent a potential  
use\-after\-free\.

## リンク

- [NVD CVE\-2026\-142901](<https://nvd.nist.gov/vuln/detail/CVE-2026-142901>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/0be03caba6c002385e74d60be934b961aa5e88dc>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/416b15ca5586a15d937952ea35fae53cae622825>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/be112ea29b4cd447c5ba05962fea7de5c0a6d521>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/f0fe24c400d36dd3aa2527ebb9193cc19ab96957>)
