---
{
  "uuid": "7de26be0-a82f-4dde-bbba-394c2f8cb905",
  "ids": [
    "CVE-2026-139400"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nnvme: pass partition flags to passthrough checks\n\nnvme_user_cmd() ha...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nnvme: pass partition flags to passthrough checks\n\nnvme_user_cmd() handles NVME_IOCTL_IO_CMD on namespace block devices,\nincluding partitions. It receives flags identifying a partition, but\npasses 0 to nvme_cmd_allowed(), bypassing the partition guard and\nallowing unprivileged passthrough commands to access sectors outside\nthe partition.\n\nPass flags to the permission check, rejecting unprivileged commands on\npartitions.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139400",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-139400"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/2ee5a26ec6d3b3e2b3d6ed981b46d9bd59a1fd4d",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/6908a702955929b0876baac9fdc57070780a76f0",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/75849948cf4401c7bf01e0ac7a070c48c4e733a8",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/be556c7761d5f9cbaae5baba821940d5b0523e89",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/c2b4c37bd98626ba9436823672cdc54d35ce143d",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-11-30T14:19:08.267Z",
  "updatedAt": "2026-12-01T06:17:45.813Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: nvme\: pass partition flags to passthrough checks nvme\_user\_cmd\(\) ha\.\.\.

- **ID**: CVE\-2026\-139400
- **危険度**: High（重要） (CVSS 7.8)
- **OS**: Linux
- **公開**: 2026-11-30

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
nvme\: pass partition flags to passthrough checks
  
nvme\_user\_cmd\(\) handles NVME\_IOCTL\_IO\_CMD on namespace block devices,  
including partitions\. It receives flags identifying a partition, but  
passes 0 to nvme\_cmd\_allowed\(\), bypassing the partition guard and  
allowing unprivileged passthrough commands to access sectors outside  
the partition\.
  
Pass flags to the permission check, rejecting unprivileged commands on  
partitions\.

## リンク

- [NVD CVE\-2026\-139400](<https://nvd.nist.gov/vuln/detail/CVE-2026-139400>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/2ee5a26ec6d3b3e2b3d6ed981b46d9bd59a1fd4d>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/6908a702955929b0876baac9fdc57070780a76f0>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/75849948cf4401c7bf01e0ac7a070c48c4e733a8>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/be556c7761d5f9cbaae5baba821940d5b0523e89>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/c2b4c37bd98626ba9436823672cdc54d35ce143d>)
