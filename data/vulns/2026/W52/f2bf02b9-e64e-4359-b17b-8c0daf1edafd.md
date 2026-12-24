---
{
  "uuid": "f2bf02b9-e64e-4359-b17b-8c0daf1edafd",
  "ids": [
    "CVE-2026-146327"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nnvme-multipath: delete the ANATT timer after draining ana_work\n\nnvme...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nnvme-multipath: delete the ANATT timer after draining ana_work\n\nnvme_mpath_stop() deletes the ANATT timer before cancelling ana_work.\nAn ana_work that is already past its controller state check can still\nread the ANA log and arm the timer after the timer was deleted. The\ncontroller is then freed with the timer armed, and nvme_anatt_timeout()\ndereferences the freed controller when it fires.\n\nCancel ana_work before deleting the timer so it cannot be armed again.\nAlso delete the timer in nvme_mpath_uninit() after draining ana_work:\ncommit 9b657c565984 (\"nvme: stop asynchronous event work before ANA\nteardown\") added the work drain there because ana_work has multiple\nproducers and nvme_mpath_stop() is skipped once ana_log_buf is NULL.\nThe timer needs the same treatment before the ANA resources are freed.",
  "titleJa": "Linuxカーネルでは、次のような脆弱性が解決されている。nvme-multipath: ana_work nvme.net をドレインした後に ANATT タイマーを削除します。",
  "summaryJa": "nvme-multipath: ana_work nvme_mpath_stop() を d した後に ANATT タイマーを削除して ana_work をキャンセルします。nvme-multipath: ANATT タイマーを削除します。nvme-multipath は、ANAT タイマーを na_work をキャンセルする前に削除します。nvme_me_mpath_stop() を nvme_get にします。nvme_new は、 nvme_a の の nvme_get の の n の n の n の n n の n の n n の n の n の n の n の の n の n の n の の n の n の の n の n の n の の n の n の n の n の n の の の n の n の n の の の n の n の の の n の の の の の の n の n n の の の の の の n の の の の n の の の の n n の の の の n の の n n の の の n の の の n の n の の n の n n の の の の の の の の の の の の の の の の n の の の の の の の の の の の の nの の の の の の の の の の部分の の の部分ののの部分のの部分ののの部分のののののののののののの部分ののの部分ののの制御子の状態チェックを既に通過した ana_work は、それでも ANA ログを読み、タイマーが削除された後にタイマーをマークできます。は....................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................     ...... ...           ...       コントローラはタイマーが腕立てた状態で解放され、nvme_anatt_timeout() はフリードコントローラが発火したときをデファレンスします。。nvme_anatt_timeout() はフリードコントローラをデファレンスします。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-146327",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-146327"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/083775310ce4fa21fa80f82b852f85de05f30329",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/63b6eb4810ba60249c83f4622716bae203d2640b",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/e94fe4e097ed27d7b11a40153de15772f7af4def",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-12-22T14:19:39.943Z",
  "updatedAt": "2026-12-23T06:18:13.847Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# Linuxカーネルでは、次のような脆弱性が解決されている。nvme\-multipath\: ana\_work nvme\.net をドレインした後に ANATT タイマーを削除します。

- **ID**: CVE\-2026\-146327
- **危険度**: High（重要） (CVSS 8.8)
- **OS**: Linux
- **公開**: 2026-12-22

## 概要（機械翻訳）

nvme\-multipath\: ana\_work nvme\_mpath\_stop\(\) を d した後に ANATT タイマーを削除して ana\_work をキャンセルします。nvme\-multipath\: ANATT タイマーを削除します。nvme\-multipath は、ANAT タイマーを na\_work をキャンセルする前に削除します。nvme\_me\_mpath\_stop\(\) を nvme\_get にします。nvme\_new は、 nvme\_a の の nvme\_get の の n の n の n の n n の n の n n の n の n の n の n の の n の n の n の の n の n の の n の n の n の の n の n の n の n の n の の の n の n の n の の の n の n の の の n の の の の の の n の n n の の の の の の n の の の の n の の の の n n の の の の n の の n n の の の n の の の n の n の の n の n n の の の の の の の の の の の の の の の の n の の の の の の の の の の の の nの の の の の の の の の の部分の の の部分ののの部分のの部分ののの部分のののののののののののの部分ののの部分ののの制御子の状態チェックを既に通過した ana\_work は、それでも ANA ログを読み、タイマーが削除された後にタイマーをマークできます。は\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.     \.\.\.\.\.\. \.\.\.           \.\.\.       コントローラはタイマーが腕立てた状態で解放され、nvme\_anatt\_timeout\(\) はフリードコントローラが発火したときをデファレンスします。。nvme\_anatt\_timeout\(\) はフリードコントローラをデファレンスします。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
nvme\-multipath\: delete the ANATT timer after draining ana\_work
  
nvme\_mpath\_stop\(\) deletes the ANATT timer before cancelling ana\_work\.  
An ana\_work that is already past its controller state check can still  
read the ANA log and arm the timer after the timer was deleted\. The  
controller is then freed with the timer armed, and nvme\_anatt\_timeout\(\)  
dereferences the freed controller when it fires\.
  
Cancel ana\_work before deleting the timer so it cannot be armed again\.  
Also delete the timer in nvme\_mpath\_uninit\(\) after draining ana\_work\:  
commit 9b657c565984 \("nvme\: stop asynchronous event work before ANA  
teardown"\) added the work drain there because ana\_work has multiple  
producers and nvme\_mpath\_stop\(\) is skipped once ana\_log\_buf is NULL\.  
The timer needs the same treatment before the ANA resources are freed\.

## リンク

- [NVD CVE\-2026\-146327](<https://nvd.nist.gov/vuln/detail/CVE-2026-146327>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/083775310ce4fa21fa80f82b852f85de05f30329>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/63b6eb4810ba60249c83f4622716bae203d2640b>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/e94fe4e097ed27d7b11a40153de15772f7af4def>)
