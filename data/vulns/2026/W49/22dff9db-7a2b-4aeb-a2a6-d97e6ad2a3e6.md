---
{
  "uuid": "22dff9db-7a2b-4aeb-a2a6-d97e6ad2a3e6",
  "ids": [
    "CVE-2026-142817"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nfork: move the coredump and exec checks into create_io_thread()\n\nOnl...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nfork: move the coredump and exec checks into create_io_thread()\n\nOnly a PF_USER_WORKER thread returns from get_signal() after a fatal\nsignal and can go on to create a thread. get_signal() sets PF_SIGNALED\nbefore it dumps core and before it lets a PF_USER_WORKER thread return.\nThat flags sticks.\n\nThe exec'ing thread itself is never signaled. But it doesn't need the check\nanyway as we moved cancellation of io_uring requests before de_thread().\ncreate_io_thread() is the only way a signaled thread creates another\none. vhost_task_create() is reached from ioctls alone.\n\nio_should_retry_thread() doesn't retry -EINTR, so io-wq callers give up\nthe same way they did when copy_process() refused.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142817",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142817"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/0e8cff375cd6fd12064547abaa868c8bc856f88c",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/915fa76e2258945cd2a9d657ef3afe5b851cdf9b",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/a6b105726213d0366665e8d23572129c3f974bd8",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/c3b9c90f32c5d7034d8e4f5544b0b82933ff7c39",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/c7ee0f9de827d01080376eb8750d86fe65383aef",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-12-03T04:18:16.257Z",
  "updatedAt": "2026-12-04T04:17:28.497Z",
  "firstSeenAt": "2026-12-04T11:25:46.745Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: fork\: move the coredump and exec checks into create\_io\_thread\(\) Onl\.\.\.

- **ID**: CVE\-2026\-142817
- **危険度**: High（重要） (CVSS 7.8)
- **OS**: Linux
- **公開**: 2026-12-03

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
fork\: move the coredump and exec checks into create\_io\_thread\(\)
  
Only a PF\_USER\_WORKER thread returns from get\_signal\(\) after a fatal  
signal and can go on to create a thread\. get\_signal\(\) sets PF\_SIGNALED  
before it dumps core and before it lets a PF\_USER\_WORKER thread return\.  
That flags sticks\.
  
The exec'ing thread itself is never signaled\. But it doesn't need the check  
anyway as we moved cancellation of io\_uring requests before de\_thread\(\)\.  
create\_io\_thread\(\) is the only way a signaled thread creates another  
one\. vhost\_task\_create\(\) is reached from ioctls alone\.
  
io\_should\_retry\_thread\(\) doesn't retry \-EINTR, so io\-wq callers give up  
the same way they did when copy\_process\(\) refused\.

## リンク

- [NVD CVE\-2026\-142817](<https://nvd.nist.gov/vuln/detail/CVE-2026-142817>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/0e8cff375cd6fd12064547abaa868c8bc856f88c>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/915fa76e2258945cd2a9d657ef3afe5b851cdf9b>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/a6b105726213d0366665e8d23572129c3f974bd8>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/c3b9c90f32c5d7034d8e4f5544b0b82933ff7c39>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/c7ee0f9de827d01080376eb8750d86fe65383aef>)
