---
{
  "uuid": "049c9c2e-1e84-4ff3-9fdd-cbec7ab7cbe7",
  "ids": [
    "CVE-2026-143148"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\nmptcp: reject DATA_ACKs against a reversed send interval\n\nack_update...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\nmptcp: reject DATA_ACKs against a reversed send interval\n\nack_update_msk() samples snd_nxt before taking the data lock, but reads\nsnd_una after taking it. Concurrent transmission and ACK processing can\ntherefore leave the sampled upper bound behind snd_una. Active-open\ncompletion also exposes a reversed interval when it initializes snd_una\nto IDSN + 1 while the socket-owned state synchronization is deferred.\n\nA peer-supplied 64-bit Data ACK half a sequence space away can pass both\nwraparound comparisons against such an interval. The resulting snd_una\ncan make __mptcp_retrans() inflate a fragment's already_sent field. Later\nACKs can then underflow data_len and cause out-of-bounds page fragments\nto be passed to TCP.\n\nRead snd_nxt after acquiring the data lock and reject reversed intervals\nbefore checking the received Data ACK. This keeps the interval shorter\nthan half the sequence space, so the existing upper-bound check cannot\naccept an advance beyond snd_nxt. Preserve the existing handling of old\nACKs and keep the transmit fields under their existing socket locking.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.7,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:L/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-143148",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-143148"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/21417a6a763bb2effde3fb319a11ef22253d8214",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/51f7bcee744439ab2aad3ad3b48e82ab9734c976",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/708599d7070f8274f36a6eabe16ce379413a552c",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/bf0a807623a3c528cf3d22fead116873c53b8ebf",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/d75e5cd72995ec2fa77ec77a593cea28e2490ff1",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-12-03T10:17:49.210Z",
  "updatedAt": "2026-12-06T01:17:50.137Z",
  "firstSeenAt": "2026-12-04T11:25:46.745Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: mptcp\: reject DATA\_ACKs against a reversed send interval ack\_update\.\.\.

- **ID**: CVE\-2026\-143148
- **危険度**: High（重要） (CVSS 7.7)
- **OS**: Linux
- **公開**: 2026-12-03

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
mptcp\: reject DATA\_ACKs against a reversed send interval
  
ack\_update\_msk\(\) samples snd\_nxt before taking the data lock, but reads  
snd\_una after taking it\. Concurrent transmission and ACK processing can  
therefore leave the sampled upper bound behind snd\_una\. Active\-open  
completion also exposes a reversed interval when it initializes snd\_una  
to IDSN \+ 1 while the socket\-owned state synchronization is deferred\.
  
A peer\-supplied 64\-bit Data ACK half a sequence space away can pass both  
wraparound comparisons against such an interval\. The resulting snd\_una  
can make \_\_mptcp\_retrans\(\) inflate a fragment's already\_sent field\. Later  
ACKs can then underflow data\_len and cause out\-of\-bounds page fragments  
to be passed to TCP\.
  
Read snd\_nxt after acquiring the data lock and reject reversed intervals  
before checking the received Data ACK\. This keeps the interval shorter  
than half the sequence space, so the existing upper\-bound check cannot  
accept an advance beyond snd\_nxt\. Preserve the existing handling of old  
ACKs and keep the transmit fields under their existing socket locking\.

## リンク

- [NVD CVE\-2026\-143148](<https://nvd.nist.gov/vuln/detail/CVE-2026-143148>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/21417a6a763bb2effde3fb319a11ef22253d8214>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/51f7bcee744439ab2aad3ad3b48e82ab9734c976>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/708599d7070f8274f36a6eabe16ce379413a552c>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/bf0a807623a3c528cf3d22fead116873c53b8ebf>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/d75e5cd72995ec2fa77ec77a593cea28e2490ff1>)
