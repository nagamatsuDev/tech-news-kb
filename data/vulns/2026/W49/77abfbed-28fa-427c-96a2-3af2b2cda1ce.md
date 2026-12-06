---
{
  "uuid": "77abfbed-28fa-427c-96a2-3af2b2cda1ce",
  "ids": [
    "CVE-2026-143159"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nnet/smc: fix link group ownership in handshake abort\n\nAn aborted fir...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nnet/smc: fix link group ownership in handshake abort\n\nAn aborted first-contact handshake can hang the handshake worker on the\nsocket lock it already holds, reset the clcsock of a socket that has\nfallen back to TCP, or corrupt the alert-node lookup when the handshake\nretries with the same connection.\n\nThe abort leaves a connection registered in a link group that another\ncontext has already unlinked for termination: smc_conn_free() skips the\nunregister when lgr->list is empty, so the alert token and alert node\nstay in lgr->conns_all. If the handshake retries another device or SMC\nversion, smc_conn_create() creates a second link group and\nsmc_lgr_register_conn() inserts the same alert node into it: the token\nloop is skipped, rb_link_node() links a node that is still in the old\ntree into the new one, and a second sock_hold() is taken where only one\nsock_put() will follow. The old group's terminator then keeps returning\nthat node from rb_first() and can kill a connection that now belongs to\nthe new group.\n\nsmc_lgr_cleanup_early() also starts a second termination of the link\ngroup that is already being terminated, which takes lock_sock() on the\nsocket the handshake worker holds; if the termination work wins the race\ninstead, it later kills the freed connection and aborts the clcsock of a\nsocket that has fallen back to TCP. Making the unregister unconditional\nalso lets smc_conn_free() reach the delayed free work on a claimed link\ngroup, where the lockless freeing check can arm it after the owner has\ncancelled it.\n\nAlways unregister the connection, claim a link group for termination\nonce under lgr_lock, keep the link group alive across the abort, and arm\nthe delayed free work only under the same lock and cancel it\nsynchronously before the teardown. Drop an already freed connection in\nsmc_conn_kill() without running the connection and socket teardown.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.2,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-143159",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-143159"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/1e1ccba5ecef761de3138d485563b06f57b32011",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/420319c0f4236686cc5e1541636f03535d18146d",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/7f599ef564ae910a4f785a8dfff501debca9fa45",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/e227b511582828c5a6513f70fc6a71211e5efbf0",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/f43d40cc56659cb6c296ac3be3d175e1c07f4288",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-12-03T10:17:50.880Z",
  "updatedAt": "2026-12-06T01:17:51.723Z",
  "firstSeenAt": "2026-12-04T11:25:46.745Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: net/smc\: fix link group ownership in handshake abort An aborted fir\.\.\.

- **ID**: CVE\-2026\-143159
- **危険度**: High（重要） (CVSS 8.2)
- **OS**: Linux
- **公開**: 2026-12-03

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
net/smc\: fix link group ownership in handshake abort
  
An aborted first\-contact handshake can hang the handshake worker on the  
socket lock it already holds, reset the clcsock of a socket that has  
fallen back to TCP, or corrupt the alert\-node lookup when the handshake  
retries with the same connection\.
  
The abort leaves a connection registered in a link group that another  
context has already unlinked for termination\: smc\_conn\_free\(\) skips the  
unregister when lgr\-&gt;list is empty, so the alert token and alert node  
stay in lgr\-&gt;conns\_all\. If the handshake retries another device or SMC  
version, smc\_conn\_create\(\) creates a second link group and  
smc\_lgr\_register\_conn\(\) inserts the same alert node into it\: the token  
loop is skipped, rb\_link\_node\(\) links a node that is still in the old  
tree into the new one, and a second sock\_hold\(\) is taken where only one  
sock\_put\(\) will follow\. The old group's terminator then keeps returning  
that node from rb\_first\(\) and can kill a connection that now belongs to  
the new group\.
  
smc\_lgr\_cleanup\_early\(\) also starts a second termination of the link  
group that is already being terminated, which takes lock\_sock\(\) on the  
socket the handshake worker holds; if the termination work wins the race  
instead, it later kills the freed connection and aborts the clcsock of a  
socket that has fallen back to TCP\. Making the unregister unconditional  
also lets smc\_conn\_free\(\) reach the delayed free work on a claimed link  
group, where the lockless freeing check can arm it after the owner has  
cancelled it\.
  
Always unregister the connection, claim a link group for termination  
once under lgr\_lock, keep the link group alive across the abort, and arm  
the delayed free work only under the same lock and cancel it  
synchronously before the teardown\. Drop an already freed connection in  
smc\_conn\_kill\(\) without running the connection and socket teardown\.

## リンク

- [NVD CVE\-2026\-143159](<https://nvd.nist.gov/vuln/detail/CVE-2026-143159>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/1e1ccba5ecef761de3138d485563b06f57b32011>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/420319c0f4236686cc5e1541636f03535d18146d>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/7f599ef564ae910a4f785a8dfff501debca9fa45>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/e227b511582828c5a6513f70fc6a71211e5efbf0>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/f43d40cc56659cb6c296ac3be3d175e1c07f4288>)
