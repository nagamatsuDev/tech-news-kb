---
{
  "uuid": "acdffdee-a69b-49ad-a0f4-7852a8a4aaeb",
  "ids": [
    "CVE-2026-139150"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nnvmet-rdma: fix double puts after a failed RDMA WRITE\n\nFor a read wi...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nnvmet-rdma: fix double puts after a failed RDMA WRITE\n\nFor a read with T10-PI the RDMA WRITE is posted alone and\nnvmet_rdma_write_data_done() posts the SEND once the metadata check\nresult is known. By then the request has been completed and its\nreferences put: __nvmet_req_complete() put ns->ref and the pc_ref, and\nnvmet_req_complete() sq->ref, right after queuing the response. The\nerror branch of nvmet_rdma_write_data_done() copies the one from\nnvmet_rdma_read_data_done() and calls nvmet_req_uninit(), which puts\nall three again. A WRITE fails whenever the connection ends with reads\nin flight, which is up to the host. Depending on timing the sq->ref\ncount goes to zero early and the queue is freed under the remaining\ncompletions, or never reaches zero and nvmet_sq_destroy() sleeps\nforever, or percpu_ref_put() dereferences NULL after percpu_ref_exit().\nns->ref stays too low for good, so disabling the namespace hangs too.\nReproduced with KASAN over rxe with a test patch forcing the PI path.\n\nDrop the nvmet_req_uninit(). The branch still releases the RDMA context\nand the response, which is all the request owns at that point.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139150",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-139150"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/04284e1aaa2644d0545b4da5796032b9bbaf3bf7",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/5355474f0cef789cf22236351cf18d09ffa46984",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/79c4b29b0520d52010caf94bc7b1b44c3e9de6f1",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/7adbb35416225a013739854fc5014417a835b4ad",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/8ad99847a4404d6511e9dc96d3424145594dc878",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-11-30T14:18:32.910Z",
  "updatedAt": "2026-12-01T06:17:37.710Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: nvmet\-rdma\: fix double puts after a failed RDMA WRITE For a read wi\.\.\.

- **ID**: CVE\-2026\-139150
- **危険度**: High（重要） (CVSS 8.1)
- **OS**: Linux
- **公開**: 2026-11-30

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
nvmet\-rdma\: fix double puts after a failed RDMA WRITE
  
For a read with T10\-PI the RDMA WRITE is posted alone and  
nvmet\_rdma\_write\_data\_done\(\) posts the SEND once the metadata check  
result is known\. By then the request has been completed and its  
references put\: \_\_nvmet\_req\_complete\(\) put ns\-&gt;ref and the pc\_ref, and  
nvmet\_req\_complete\(\) sq\-&gt;ref, right after queuing the response\. The  
error branch of nvmet\_rdma\_write\_data\_done\(\) copies the one from  
nvmet\_rdma\_read\_data\_done\(\) and calls nvmet\_req\_uninit\(\), which puts  
all three again\. A WRITE fails whenever the connection ends with reads  
in flight, which is up to the host\. Depending on timing the sq\-&gt;ref  
count goes to zero early and the queue is freed under the remaining  
completions, or never reaches zero and nvmet\_sq\_destroy\(\) sleeps  
forever, or percpu\_ref\_put\(\) dereferences NULL after percpu\_ref\_exit\(\)\.  
ns\-&gt;ref stays too low for good, so disabling the namespace hangs too\.  
Reproduced with KASAN over rxe with a test patch forcing the PI path\.
  
Drop the nvmet\_req\_uninit\(\)\. The branch still releases the RDMA context  
and the response, which is all the request owns at that point\.

## リンク

- [NVD CVE\-2026\-139150](<https://nvd.nist.gov/vuln/detail/CVE-2026-139150>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/04284e1aaa2644d0545b4da5796032b9bbaf3bf7>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/5355474f0cef789cf22236351cf18d09ffa46984>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/79c4b29b0520d52010caf94bc7b1b44c3e9de6f1>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/7adbb35416225a013739854fc5014417a835b4ad>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/8ad99847a4404d6511e9dc96d3424145594dc878>)
