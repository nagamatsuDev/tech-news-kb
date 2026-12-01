---
{
  "uuid": "b51addea-441c-4dad-95d0-baf2fc95df9d",
  "ids": [
    "CVE-2026-139098"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\ntcp: avoid double destroy in tcp_abort() of an unaccepted child\n\ntcp...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\ntcp: avoid double destroy in tcp_abort() of an unaccepted child\n\ntcp_abort() checks for TCP_CLOSE while only owning the socket lock,\nthen grabs the BH lock before calling tcp_done_with_error().\n\nFor a child still sitting in a listener accept queue (which can be\nreached via SOCK_DESTROY or bpf_sock_destroy()), inet_csk_listen_stop()\ncan run in this window: it only holds the child BH lock, and calls\ninet_child_forget(), which disconnects, orphans and destroys the child.\n\ntcp_abort() then calls tcp_done_with_error() -> tcp_done(), which sees\nSOCK_DEAD and calls inet_csk_destroy_sock() a second time, leading to\na double sock_put() and a use-after-free.\n\nRecheck TCP_CLOSE after acquiring the BH lock, unless we just closed\na listener ourselves, in which case tcp_done_with_error() must still\nrun to report the error.\n\nNote that the WARN_ON(sock_owned_by_user(child)) in\ninet_csk_listen_stop() can still trigger in this window.\n\n[edumazet: recheck TCP_CLOSE under the BH lock instead of moving the test, smaller diff]",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139098",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-139098"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/35732ee7c3a78061dea9421d44d382c94f53ff6c",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/92f78b000427f5705171497135fe4f0d202c0a88",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/b6bdafd96b74ad0684f09599f9d56695c1854968",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/dbd62ad55a4c898f5a4c9edb20c0c062afb799df",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/ee9cfcb38b09569c50ce0ab3dabafa201c498ae1",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-11-30T14:18:18.077Z",
  "updatedAt": "2026-12-01T06:17:34.650Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: tcp\: avoid double destroy in tcp\_abort\(\) of an unaccepted child tcp\.\.\.

- **ID**: CVE\-2026\-139098
- **危険度**: High（重要） (CVSS 7.8)
- **OS**: Linux
- **公開**: 2026-11-30

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
tcp\: avoid double destroy in tcp\_abort\(\) of an unaccepted child
  
tcp\_abort\(\) checks for TCP\_CLOSE while only owning the socket lock,  
then grabs the BH lock before calling tcp\_done\_with\_error\(\)\.
  
For a child still sitting in a listener accept queue \(which can be  
reached via SOCK\_DESTROY or bpf\_sock\_destroy\(\)\), inet\_csk\_listen\_stop\(\)  
can run in this window\: it only holds the child BH lock, and calls  
inet\_child\_forget\(\), which disconnects, orphans and destroys the child\.
  
tcp\_abort\(\) then calls tcp\_done\_with\_error\(\) \-&gt; tcp\_done\(\), which sees  
SOCK\_DEAD and calls inet\_csk\_destroy\_sock\(\) a second time, leading to  
a double sock\_put\(\) and a use\-after\-free\.
  
Recheck TCP\_CLOSE after acquiring the BH lock, unless we just closed  
a listener ourselves, in which case tcp\_done\_with\_error\(\) must still  
run to report the error\.
  
Note that the WARN\_ON\(sock\_owned\_by\_user\(child\)\) in  
inet\_csk\_listen\_stop\(\) can still trigger in this window\.
  
\[edumazet\: recheck TCP\_CLOSE under the BH lock instead of moving the test, smaller diff\]

## リンク

- [NVD CVE\-2026\-139098](<https://nvd.nist.gov/vuln/detail/CVE-2026-139098>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/35732ee7c3a78061dea9421d44d382c94f53ff6c>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/92f78b000427f5705171497135fe4f0d202c0a88>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/b6bdafd96b74ad0684f09599f9d56695c1854968>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/dbd62ad55a4c898f5a4c9edb20c0c062afb799df>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/ee9cfcb38b09569c50ce0ab3dabafa201c498ae1>)
