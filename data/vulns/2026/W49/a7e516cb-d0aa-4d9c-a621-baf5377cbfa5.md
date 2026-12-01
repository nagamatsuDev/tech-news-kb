---
{
  "uuid": "a7e516cb-d0aa-4d9c-a621-baf5377cbfa5",
  "ids": [
    "CVE-2026-99866"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\ndrm/amdgpu: drop the gang leader reference when freeing gang jobs\n\nE...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\ndrm/amdgpu: drop the gang leader reference when freeing gang jobs\n\nEvery job of a gang except the leader holds a reference to the\nscheduled fence of the leader in job->gang_submit. Only\namdgpu_job_free(), used for jobs which never ran, drops it, so for every\ngang submission which completes the scheduler fence of the leader, and\nwith it its hardware fence, is leaked. amdgpu_job_free() in turn checks\nfor the leader only after drm_sched_job_cleanup() cleared the scheduler\nfence, so a leader freed there drops a reference it never took.\n\nOn navi31, 100 submissions of a GFX + COMPUTE gang grow the slab cache\ndrm_sched_fence is merged into by 60 to 180 objects each time, while\n100 GFX only submissions don't.\n\nUse amdgpu_job_free() for the jobs the scheduler frees too, and check\nfor the gang leader there before drm_sched_job_cleanup() clears the\nscheduler fence. As the scheduler clears the entity of the jobs it\npicked up, check for the scheduler fence instead to tell whether the job\nneeds cleaning up.\n\nKeep freeing the remaining IBs with amdgpu_job_free_resources() after\ndrm_sched_job_cleanup(), so that it frees them with the hardware fence or\nright away and not with the scheduler fence, which nobody signals for\njobs aborted after drm_sched_job_arm(), like a CS returning -EAGAIN.\n\nv2: unify amdgpu_job_free() and amdgpu_job_free_cb() (Christian), don't\n    free the remaining IBs with the scheduler fence\nv3: drop the comments (Christian)\nv4: free the IBs with amdgpu_job_free_resources() again (Christian)\n\n(cherry picked from commit df4d6d404d44bbc8fc850bc7f9f136a25dabf180)",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-99866",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-99866"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/022471384f88d86c68f08de7bfeb9fbd6cc3c75c",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/5027839fd02b107d50a8fcbdb75b37c885f68a32",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/94f67beb15993066c97bd31d9c176b9fe00a9df9",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/b83464af4ddd549c2998d52f04fda6910de521ed",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/c1584e10a7deb655438f21867b2b7a356a9aaf9f",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-11-30T14:20:20.583Z",
  "updatedAt": "2026-12-01T06:17:54.777Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: drm/amdgpu\: drop the gang leader reference when freeing gang jobs E\.\.\.

- **ID**: CVE\-2026\-99866
- **危険度**: High（重要） (CVSS 7.0)
- **OS**: Linux
- **公開**: 2026-11-30

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
drm/amdgpu\: drop the gang leader reference when freeing gang jobs
  
Every job of a gang except the leader holds a reference to the  
scheduled fence of the leader in job\-&gt;gang\_submit\. Only  
amdgpu\_job\_free\(\), used for jobs which never ran, drops it, so for every  
gang submission which completes the scheduler fence of the leader, and  
with it its hardware fence, is leaked\. amdgpu\_job\_free\(\) in turn checks  
for the leader only after drm\_sched\_job\_cleanup\(\) cleared the scheduler  
fence, so a leader freed there drops a reference it never took\.
  
On navi31, 100 submissions of a GFX \+ COMPUTE gang grow the slab cache  
drm\_sched\_fence is merged into by 60 to 180 objects each time, while  
100 GFX only submissions don't\.
  
Use amdgpu\_job\_free\(\) for the jobs the scheduler frees too, and check  
for the gang leader there before drm\_sched\_job\_cleanup\(\) clears the  
scheduler fence\. As the scheduler clears the entity of the jobs it  
picked up, check for the scheduler fence instead to tell whether the job  
needs cleaning up\.
  
Keep freeing the remaining IBs with amdgpu\_job\_free\_resources\(\) after  
drm\_sched\_job\_cleanup\(\), so that it frees them with the hardware fence or  
right away and not with the scheduler fence, which nobody signals for  
jobs aborted after drm\_sched\_job\_arm\(\), like a CS returning \-EAGAIN\.
  
v2\: unify amdgpu\_job\_free\(\) and amdgpu\_job\_free\_cb\(\) \(Christian\), don't  
    free the remaining IBs with the scheduler fence  
v3\: drop the comments \(Christian\)  
v4\: free the IBs with amdgpu\_job\_free\_resources\(\) again \(Christian\)
  
\(cherry picked from commit df4d6d404d44bbc8fc850bc7f9f136a25dabf180\)

## リンク

- [NVD CVE\-2026\-99866](<https://nvd.nist.gov/vuln/detail/CVE-2026-99866>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/022471384f88d86c68f08de7bfeb9fbd6cc3c75c>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/5027839fd02b107d50a8fcbdb75b37c885f68a32>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/94f67beb15993066c97bd31d9c176b9fe00a9df9>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/b83464af4ddd549c2998d52f04fda6910de521ed>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/c1584e10a7deb655438f21867b2b7a356a9aaf9f>)
