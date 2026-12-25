---
{
  "uuid": "f875efb9-a1fa-44c3-a2b5-a7b1a6bd40bc",
  "ids": [
    "CVE-2026-132491"
  ],
  "title": "An out-of-bounds write issue was addressed with improved bounds checking.",
  "summary": "An out-of-bounds write issue was addressed with improved bounds checking. This issue is fixed in macOS Golden Gate 27.3, macOS Sequoia 15.8.4, macOS Tahoe 26.7.4. Connecting to a malicious NFS server may lead to kernel memory corruption.",
  "titleJa": "境界外書き込みの問題には、境界チェックの改善が加えられている。",
  "summaryJa": "境界外書き込み問題は境界チェックの改善で対処された。は.。                                                                                                                                                                                                                                      この問題は、macOS Golden Gate 27.3、macOS Sequoia 15.8.4、macOS Tahoe 26.7.4 で修正されている。。                                                                                                                                                                                                                                        悪意あるNFSサーバーに接続すると、カーネルのメモリ破壊につながる可能性があります。。。、二",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [
    "macOS"
  ],
  "languages": [],
  "products": [
    "apple macos"
  ],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://support.apple.com/en-us/150143",
      "host": "support.apple.com",
      "label": "ベンダー発表 (support.apple.com)"
    },
    {
      "kind": "vendor",
      "url": "https://support.apple.com/en-us/150144",
      "host": "support.apple.com",
      "label": "ベンダー発表 (support.apple.com)"
    },
    {
      "kind": "vendor",
      "url": "https://support.apple.com/en-us/150145",
      "host": "support.apple.com",
      "label": "ベンダー発表 (support.apple.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-132491",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-132491"
    }
  ],
  "publishedAt": "2026-12-14T22:18:34.547Z",
  "updatedAt": "2026-12-24T17:41:45.380Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# 境界外書き込みの問題には、境界チェックの改善が加えられている。

- **ID**: CVE\-2026\-132491
- **危険度**: Critical（緊急） (CVSS 9.8)
- **OS**: macOS
- **公開**: 2026-12-14

## 概要（機械翻訳）

境界外書き込み問題は境界チェックの改善で対処された。は\.。                                                                                                                                                                                                                                      この問題は、macOS Golden Gate 27\.3、macOS Sequoia 15\.8\.4、macOS Tahoe 26\.7\.4 で修正されている。。                                                                                                                                                                                                                                        悪意あるNFSサーバーに接続すると、カーネルのメモリ破壊につながる可能性があります。。。、二

## 原文

An out\-of\-bounds write issue was addressed with improved bounds checking\. This issue is fixed in macOS Golden Gate 27\.3, macOS Sequoia 15\.8\.4, macOS Tahoe 26\.7\.4\. Connecting to a malicious NFS server may lead to kernel memory corruption\.

## リンク

- [ベンダー発表 \(support\.apple\.com\)](<https://support.apple.com/en-us/150143>)
- [ベンダー発表 \(support\.apple\.com\)](<https://support.apple.com/en-us/150144>)
- [ベンダー発表 \(support\.apple\.com\)](<https://support.apple.com/en-us/150145>)
- [NVD CVE\-2026\-132491](<https://nvd.nist.gov/vuln/detail/CVE-2026-132491>)
