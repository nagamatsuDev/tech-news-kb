---
{
  "uuid": "3bdfa3b2-fb6e-49cd-9485-accc0c3a1ca8",
  "ids": [
    "CVE-2026-146148"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nvirtio_balloon: drain update works on probe error paths\n\ninit_vqs() ...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nvirtio_balloon: drain update works on probe error paths\n\ninit_vqs() arms the stats virtqueue callback, so an update work can\nalready be queued on the system freezable workqueue while\nvirtballoon_probe() is still running.  If a later probe step fails, the\nerror unwind deletes the virtqueues and frees vb without stopping the\nworks, and the queued work runs after the balloon struct is gone:\n\n  BUG: KFENCE: use-after-free read in virtqueue_get_buf_ctx\n   update_balloon_stats_func+0x121/0x300\n   Workqueue: events_freezable update_balloon_stats_func\n\nremove() already handles this via virtballoon_quiesce().  Factor the\nstopping of the update works out of it and run it on the probe error\npath as well, before the queues and vb go away.\n\nThe same hole exists when init_vqs() itself fails after\nvirtio_find_vqs() succeeded: the stats priming can fail with the queues\nup and the callback armed, yet probe jumps straight to out_free_vb and\nleaks the virtqueues while the queued work still references vb.  Unwind\ninside init_vqs() in that case, stopping the works before the queues\nare deleted.\n\nAlso reset the device before del_vqs() on these paths, like\nremove_common() and the virtio_net/virtio_scsi error unwinds do:\nwithout the reset the queues stay enabled on the device and the next\nprobe fails in setup_vq() with -ENOENT.\n\nThe drained work takes vb->wakeup_lock in process_wakeup_event() and\nfinish_wakeup_event(), so this depends on \"virtio_balloon: initialize\nwakeup_lock before virtqueues are set up\", which moves that\nspin_lock_init() to the top of probe.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.4,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-146148",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-146148"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/117961cee6221750540ed21fa179e307aead9bcc",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/78d82263b9ff30af3964155825dba58c379c17b2",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/df391f4b5c555926ad334f19bff2b25fa70e5bdb",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/e16ce241baa613b341e028d29717a2b64baaf7d3",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/e9cffce89e25b0d1524389fc3600de77f181a992",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-12-16T16:19:32.617Z",
  "updatedAt": "2026-12-17T15:23:41.363Z",
  "firstSeenAt": "2026-12-18T01:55:48.051Z",
  "week": "2026-W51"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: virtio\_balloon\: drain update works on probe error paths init\_vqs\(\) \.\.\.

- **ID**: CVE\-2026\-146148
- **危険度**: High（重要） (CVSS 8.4)
- **OS**: Linux
- **公開**: 2026-12-16

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
virtio\_balloon\: drain update works on probe error paths
  
init\_vqs\(\) arms the stats virtqueue callback, so an update work can  
already be queued on the system freezable workqueue while  
virtballoon\_probe\(\) is still running\.  If a later probe step fails, the  
error unwind deletes the virtqueues and frees vb without stopping the  
works, and the queued work runs after the balloon struct is gone\:
  
  BUG\: KFENCE\: use\-after\-free read in virtqueue\_get\_buf\_ctx  
   update\_balloon\_stats\_func\+0x121/0x300  
   Workqueue\: events\_freezable update\_balloon\_stats\_func
  
remove\(\) already handles this via virtballoon\_quiesce\(\)\.  Factor the  
stopping of the update works out of it and run it on the probe error  
path as well, before the queues and vb go away\.
  
The same hole exists when init\_vqs\(\) itself fails after  
virtio\_find\_vqs\(\) succeeded\: the stats priming can fail with the queues  
up and the callback armed, yet probe jumps straight to out\_free\_vb and  
leaks the virtqueues while the queued work still references vb\.  Unwind  
inside init\_vqs\(\) in that case, stopping the works before the queues  
are deleted\.
  
Also reset the device before del\_vqs\(\) on these paths, like  
remove\_common\(\) and the virtio\_net/virtio\_scsi error unwinds do\:  
without the reset the queues stay enabled on the device and the next  
probe fails in setup\_vq\(\) with \-ENOENT\.
  
The drained work takes vb\-&gt;wakeup\_lock in process\_wakeup\_event\(\) and  
finish\_wakeup\_event\(\), so this depends on "virtio\_balloon\: initialize  
wakeup\_lock before virtqueues are set up", which moves that  
spin\_lock\_init\(\) to the top of probe\.

## リンク

- [NVD CVE\-2026\-146148](<https://nvd.nist.gov/vuln/detail/CVE-2026-146148>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/117961cee6221750540ed21fa179e307aead9bcc>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/78d82263b9ff30af3964155825dba58c379c17b2>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/df391f4b5c555926ad334f19bff2b25fa70e5bdb>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/e16ce241baa613b341e028d29717a2b64baaf7d3>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/e9cffce89e25b0d1524389fc3600de77f181a992>)
