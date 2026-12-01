---
{
  "uuid": "99d0ad71-704c-4f0a-a7ea-35b1bcd2bcbe",
  "ids": [
    "CVE-2026-99986"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\ndrm/amdkfd: fix doorbell allocation race creating duplicate allocati...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\ndrm/amdkfd: fix doorbell allocation race creating duplicate allocations\n\nThe check-and-allocate sequence on pdd->qpd.proc_doorbells is\nlockless at every call site of kfd_alloc_process_doorbells():\nkfd_get_process_doorbells() (mmap of /dev/kfd),\nkfd_ioctl_create_queue() and the CRIU restore path each test the\npointer under different locking (or none), so two racing threads can\nboth observe NULL and each allocate a doorbell BO and bitmap,\norphaning one allocation and handing the two mappings different\nbacking pages.\n\nMove the serialization into kfd_alloc_process_doorbells() itself,\nusing a new per-process-device mutex so all three call sites are\ncovered regardless of their own locking.  The device-global\nkfd->doorbell_mutex is not suitable here: it is acquired under\ndqm->lock on the kernel-doorbell path (start_cpsch() -> pm_init() ->\nkq_initialize() -> kfd_get_kernel_doorbell()), so holding it across\nthe sleeping allocations above would create a lock-ordering\ninversion with dqm->lock via TTM eviction, and it would also\nserialize doorbell setup of unrelated processes behind a\ndevice-wide lock for per-process state.\n\nThis issue was discovered by Tencent CodeBuddy Security.\n\nv3 (Felix Kuehling):\n- Removed unlocked check in kfd_get_process_doorbell flagged as\n  problematic by Sashiko Bot. Fall back to the locked check inside\n  kfd_alloc_process_doorbells\n- Added missing mutex_destroy\nv4 (Felix Kuehling):\n- Removed unlocked checks around other kfd_alloc_process_doorbells calls\n\n(cherry picked from commit 4e27ba5ad5f76932d4f6cbacd25c81c2dd40ec4a)",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-99986",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-99986"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/2081dc291247066cf174f9ad4b20eaffc5663dc0",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/84d62591d343e1aa2c045cf4c5f079eee4500da7",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/8b1cb368bce3a3a670e36b82372aa0033ffe3d85",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/99dfb16dd7cbe0e0c298b65e099e8d5b93ad8ac5",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/bebad45050945a3d668d6701fb77ae2571c5d44b",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-11-30T14:20:41.680Z",
  "updatedAt": "2026-12-01T06:17:59.520Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: drm/amdkfd\: fix doorbell allocation race creating duplicate allocati\.\.\.

- **ID**: CVE\-2026\-99986
- **危険度**: High（重要） (CVSS 7.8)
- **OS**: Linux
- **公開**: 2026-11-30

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
drm/amdkfd\: fix doorbell allocation race creating duplicate allocations
  
The check\-and\-allocate sequence on pdd\-&gt;qpd\.proc\_doorbells is  
lockless at every call site of kfd\_alloc\_process\_doorbells\(\)\:  
kfd\_get\_process\_doorbells\(\) \(mmap of /dev/kfd\),  
kfd\_ioctl\_create\_queue\(\) and the CRIU restore path each test the  
pointer under different locking \(or none\), so two racing threads can  
both observe NULL and each allocate a doorbell BO and bitmap,  
orphaning one allocation and handing the two mappings different  
backing pages\.
  
Move the serialization into kfd\_alloc\_process\_doorbells\(\) itself,  
using a new per\-process\-device mutex so all three call sites are  
covered regardless of their own locking\.  The device\-global  
kfd\-&gt;doorbell\_mutex is not suitable here\: it is acquired under  
dqm\-&gt;lock on the kernel\-doorbell path \(start\_cpsch\(\) \-&gt; pm\_init\(\) \-&gt;  
kq\_initialize\(\) \-&gt; kfd\_get\_kernel\_doorbell\(\)\), so holding it across  
the sleeping allocations above would create a lock\-ordering  
inversion with dqm\-&gt;lock via TTM eviction, and it would also  
serialize doorbell setup of unrelated processes behind a  
device\-wide lock for per\-process state\.
  
This issue was discovered by Tencent CodeBuddy Security\.
  
v3 \(Felix Kuehling\)\:  
\- Removed unlocked check in kfd\_get\_process\_doorbell flagged as  
  problematic by Sashiko Bot\. Fall back to the locked check inside  
  kfd\_alloc\_process\_doorbells  
\- Added missing mutex\_destroy  
v4 \(Felix Kuehling\)\:  
\- Removed unlocked checks around other kfd\_alloc\_process\_doorbells calls
  
\(cherry picked from commit 4e27ba5ad5f76932d4f6cbacd25c81c2dd40ec4a\)

## リンク

- [NVD CVE\-2026\-99986](<https://nvd.nist.gov/vuln/detail/CVE-2026-99986>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/2081dc291247066cf174f9ad4b20eaffc5663dc0>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/84d62591d343e1aa2c045cf4c5f079eee4500da7>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/8b1cb368bce3a3a670e36b82372aa0033ffe3d85>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/99dfb16dd7cbe0e0c298b65e099e8d5b93ad8ac5>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/bebad45050945a3d668d6701fb77ae2571c5d44b>)
