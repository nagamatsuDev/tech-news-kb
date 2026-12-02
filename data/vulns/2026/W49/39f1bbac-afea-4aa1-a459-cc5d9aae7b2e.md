---
{
  "uuid": "39f1bbac-afea-4aa1-a459-cc5d9aae7b2e",
  "ids": [
    "CVE-2026-139355"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nRDMA/rxe: Hold netdev reference for transmit skbs\n\nrxe_init_packet()...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nRDMA/rxe: Hold netdev reference for transmit skbs\n\nrxe_init_packet() assigns skb->dev from an RCU-protected GID attribute\nwithout holding a netdev reference. If the netdev is unregistered before\nthe skb is freed, subsequent accesses to skb->dev are unsafe.\n\nHold a reference with dev_hold() when the skb is initialized and release\nit from the transmit destructor or via rxe_put_skb() on error paths that\nrun before the destructor is installed.\n\nskb->dev can change on the TX path (VLAN/bond/tunnel, ip_finish_output2,\netc.), so put must use the same netdev that was held. Stash that pointer\nin skb_shinfo()->destructor_arg: skb->cb is already used by\nrxe_pkt_info and is rewritten by IP control blocks.\n\nTo avoid blocking netdev unregistration on held skbs, flush all QPs to\nthe error state on NETDEV_GOING_DOWN and NETDEV_UNREGISTER so pending TX\nwork is drained and references can be dropped.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139355",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-139355"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/19881618ffa454c63e6b6bf34acd7cac28c695dc",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/357bb10d3fdd35c7c8023796e5d96197b19b2cbf",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/3e582711768f88c296b06624a319b18dc26f450b",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/acf8eb1a285c4ee840fdd4c77d573c791e96402b",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/e04100461ab819f13350de4c51c324f1c2223f0c",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-11-30T14:19:01.583Z",
  "updatedAt": "2026-12-02T10:17:19.447Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: RDMA/rxe\: Hold netdev reference for transmit skbs rxe\_init\_packet\(\)\.\.\.

- **ID**: CVE\-2026\-139355
- **危険度**: High（重要） (CVSS 7.0)
- **OS**: Linux
- **公開**: 2026-11-30

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
RDMA/rxe\: Hold netdev reference for transmit skbs
  
rxe\_init\_packet\(\) assigns skb\-&gt;dev from an RCU\-protected GID attribute  
without holding a netdev reference\. If the netdev is unregistered before  
the skb is freed, subsequent accesses to skb\-&gt;dev are unsafe\.
  
Hold a reference with dev\_hold\(\) when the skb is initialized and release  
it from the transmit destructor or via rxe\_put\_skb\(\) on error paths that  
run before the destructor is installed\.
  
skb\-&gt;dev can change on the TX path \(VLAN/bond/tunnel, ip\_finish\_output2,  
etc\.\), so put must use the same netdev that was held\. Stash that pointer  
in skb\_shinfo\(\)\-&gt;destructor\_arg\: skb\-&gt;cb is already used by  
rxe\_pkt\_info and is rewritten by IP control blocks\.
  
To avoid blocking netdev unregistration on held skbs, flush all QPs to  
the error state on NETDEV\_GOING\_DOWN and NETDEV\_UNREGISTER so pending TX  
work is drained and references can be dropped\.

## リンク

- [NVD CVE\-2026\-139355](<https://nvd.nist.gov/vuln/detail/CVE-2026-139355>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/19881618ffa454c63e6b6bf34acd7cac28c695dc>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/357bb10d3fdd35c7c8023796e5d96197b19b2cbf>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/3e582711768f88c296b06624a319b18dc26f450b>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/acf8eb1a285c4ee840fdd4c77d573c791e96402b>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/e04100461ab819f13350de4c51c324f1c2223f0c>)
