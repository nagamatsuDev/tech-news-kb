---
{
  "uuid": "5c6f5b43-d7ee-4a7a-afe2-eeed6dcd79e5",
  "ids": [
    "CVE-2026-145903"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nirqchip/gic-v4: Clear the domain and fwnode pointers after freeing t...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nirqchip/gic-v4: Clear the domain and fwnode pointers after freeing them\n\nThe GICv4 allocation and teardown paths free their irq domains and\nfwnodes but leave the pointers set, and the allocation error paths test\nthose pointers before removing them. struct its_vm and struct its_vpe\nare embedded in KVM's per-VM and per-vCPU state, so nothing re-zeroes\nthem between two attempts, and an error path taken after an earlier one\nalready freed the domain calls irq_domain_remove() on freed memory.\n\nReaching this takes two allocation failures, one to leave the stale\npointer behind and one to send the next attempt down the error path.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145903",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-145903"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/7010546a0e01389cde36de4a3269b9e9e378c9c7",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/85185ae837f42ae6a51918f0998c5ee45b14a8c9",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/861bebd1fac5f5a25c11e40aec3c3291542045d1",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/99b16eb7d51cfc554b8e3aee16d17772873edcae",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/a317bbbbe7ed0e1a19e6f098f6fbd363d9c89499",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-12-07T02:18:55.670Z",
  "updatedAt": "2026-12-07T15:22:42.770Z",
  "firstSeenAt": "2026-12-08T08:00:10.144Z",
  "week": "2026-W50"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: irqchip/gic\-v4\: Clear the domain and fwnode pointers after freeing t\.\.\.

- **ID**: CVE\-2026\-145903
- **危険度**: High（重要） (CVSS 7.0)
- **OS**: Linux
- **公開**: 2026-12-07

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
irqchip/gic\-v4\: Clear the domain and fwnode pointers after freeing them
  
The GICv4 allocation and teardown paths free their irq domains and  
fwnodes but leave the pointers set, and the allocation error paths test  
those pointers before removing them\. struct its\_vm and struct its\_vpe  
are embedded in KVM's per\-VM and per\-vCPU state, so nothing re\-zeroes  
them between two attempts, and an error path taken after an earlier one  
already freed the domain calls irq\_domain\_remove\(\) on freed memory\.
  
Reaching this takes two allocation failures, one to leave the stale  
pointer behind and one to send the next attempt down the error path\.

## リンク

- [NVD CVE\-2026\-145903](<https://nvd.nist.gov/vuln/detail/CVE-2026-145903>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/7010546a0e01389cde36de4a3269b9e9e378c9c7>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/85185ae837f42ae6a51918f0998c5ee45b14a8c9>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/861bebd1fac5f5a25c11e40aec3c3291542045d1>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/99b16eb7d51cfc554b8e3aee16d17772873edcae>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/a317bbbbe7ed0e1a19e6f098f6fbd363d9c89499>)
