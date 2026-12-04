---
{
  "uuid": "7f3a808e-ceca-4d3b-9a9c-7ee986ab42de",
  "ids": [
    "CVE-2026-143151"
  ],
  "title": "In the Linux kernel, the following vulnerability has been resolved:\n\ntcp: fix authentication bypass via unsupported TCP auth options\n\ntcp...",
  "summary": "In the Linux kernel, the following vulnerability has been resolved:\n\ntcp: fix authentication bypass via unsupported TCP auth options\n\ntcp_inbound_hash() parses both TCP-MD5 and TCP-AO options when at\nleast one of the two features is enabled. With TCP_MD5SIG=y and\nTCP_AO=n, a packet carrying an AO option reaches the disabled\ntcp_inbound_ao_hash() stub. That stub returns success, so sockets\nconfigured to require MD5 authentication end up accepting\nunauthenticated data. A forged AO option skips the unsigned fast\npath, which is the only place where tcp_inbound_hash() can return\nSKB_DROP_REASON_TCP_MD5NOTFOUND.\n\nThe inverse configuration with TCP_MD5SIG=n and TCP_AO=y has the same\nproblem for an MD5 option on AO sockets.\n\nNote that TCP-AO depends on 64BIT: therefore, every 32-bit kernel with\nTCP_MD5SIG=y is in the vulnerable configuration.\n\nMake the disabled stubs reject options for the unsupported\nauthentication scheme. This matches the real helpers' behavior for\nsockets without keys. It also means that kernels with TCP_MD5SIG=n and\nTCP_AO=y now drop segments carrying an MD5 option on unkeyed sockets,\nas kernels configured with TCP_MD5SIG=y already do.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.4,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-143151",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-143151"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/61002aa895d50414adfb835db81827fb00275679",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/7cc235fb1251fec1183e3158c60d2e504c2a8e8b",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/9761df82ee9e68fd5cbe3bab578476992939353a",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    },
    {
      "kind": "reference",
      "url": "https://git.kernel.org/stable/c/dd74ade551508a19f3c3ab5e92beded5f97e9510",
      "host": "git.kernel.org",
      "label": "git.kernel.org"
    }
  ],
  "publishedAt": "2026-12-03T10:17:49.670Z",
  "updatedAt": "2026-12-04T04:17:39.000Z",
  "firstSeenAt": "2026-12-04T11:25:46.745Z",
  "week": "2026-W49"
}
---

# In the Linux kernel, the following vulnerability has been resolved\: tcp\: fix authentication bypass via unsupported TCP auth options tcp\.\.\.

- **ID**: CVE\-2026\-143151
- **危険度**: High（重要） (CVSS 7.4)
- **OS**: Linux
- **公開**: 2026-12-03

## 原文

In the Linux kernel, the following vulnerability has been resolved\:
  
tcp\: fix authentication bypass via unsupported TCP auth options
  
tcp\_inbound\_hash\(\) parses both TCP\-MD5 and TCP\-AO options when at  
least one of the two features is enabled\. With TCP\_MD5SIG\=y and  
TCP\_AO\=n, a packet carrying an AO option reaches the disabled  
tcp\_inbound\_ao\_hash\(\) stub\. That stub returns success, so sockets  
configured to require MD5 authentication end up accepting  
unauthenticated data\. A forged AO option skips the unsigned fast  
path, which is the only place where tcp\_inbound\_hash\(\) can return  
SKB\_DROP\_REASON\_TCP\_MD5NOTFOUND\.
  
The inverse configuration with TCP\_MD5SIG\=n and TCP\_AO\=y has the same  
problem for an MD5 option on AO sockets\.
  
Note that TCP\-AO depends on 64BIT\: therefore, every 32\-bit kernel with  
TCP\_MD5SIG\=y is in the vulnerable configuration\.
  
Make the disabled stubs reject options for the unsupported  
authentication scheme\. This matches the real helpers' behavior for  
sockets without keys\. It also means that kernels with TCP\_MD5SIG\=n and  
TCP\_AO\=y now drop segments carrying an MD5 option on unkeyed sockets,  
as kernels configured with TCP\_MD5SIG\=y already do\.

## リンク

- [NVD CVE\-2026\-143151](<https://nvd.nist.gov/vuln/detail/CVE-2026-143151>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/61002aa895d50414adfb835db81827fb00275679>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/7cc235fb1251fec1183e3158c60d2e504c2a8e8b>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/9761df82ee9e68fd5cbe3bab578476992939353a>)
- [git\.kernel\.org](<https://git.kernel.org/stable/c/dd74ade551508a19f3c3ab5e92beded5f97e9510>)
