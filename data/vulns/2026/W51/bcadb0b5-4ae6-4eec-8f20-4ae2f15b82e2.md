---
{
  "uuid": "bcadb0b5-4ae6-4eec-8f20-4ae2f15b82e2",
  "ids": [
    "CVE-2026-155680"
  ],
  "title": "GuruxDLMS.c before 9.0.2608.1701 contains an out-of-bounds write vulnerability in apdu_parsePDU() that allows remote unauthenticated atta...",
  "summary": "GuruxDLMS.c before 9.0.2608.1701 contains an out-of-bounds write vulnerability in apdu_parsePDU() that allows remote unauthenticated attackers to overflow the 8-byte sourceSystemTitle field via unciphered AARQ requests. Attackers can send a crafted AARQ with an oversized calling-AP-title before association to overwrite invokeID, addresses, authentication level, and password descriptor, corrupting security state or crashing the server.",
  "titleJa": "GuruxDLMS.c before Hg.0.2608.1701には、リモートの認証されていない攻撃を許容するapdu_parsePDU()の書き込み脆弱性が含まれている。",
  "summaryJa": "GuruxDLMS.c before Hg.0.2608.1701には、apdu_parsePDU()の書き込み脆弱性が含まれている。これにより、リモートの認証されていない攻撃者が暗号化されていないAARQリクエストを介して8バイトのsourceSystemTitleフィールドをオーバーフローできる。攻撃者は、呼び出しID、アドレス、認証レベル、パスワード記述子を上書きし、セキュリティ状態を壊したり、サーバーをクラッシュさせる前に、大きめのcall-APタイトルを持つグラフ化されたAARQを送信することができる。は、サーバーがクラッシュする。は、コールされる。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:H",
  "os": [],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-155680",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-155680"
    },
    {
      "kind": "patch",
      "url": "https://github.com/Gurux/GuruxDLMS.c/commit/4046d8bfc70807992b6d310db24b8be2b307312f",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/CaffinatedSquirrel-OG/advisories/blob/main/2026-11-gurux-dlms-c.md",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/Gurux/GuruxDLMS.c/blob/b14e6e0b5505d90a78d059f3bafd70c91b08f564/development/src/apdu.c#L1710-L1743",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.gurux.fi/release/guruxdlmsc-9026081701",
      "host": "www.gurux.fi",
      "label": "www.gurux.fi"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/guruxdlms-c-before-9.0.2608.1701-out-of-bounds-write-via-aarq-calling-ap-title",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-18T14:18:14.940Z",
  "updatedAt": "2026-12-18T16:24:37.097Z",
  "firstSeenAt": "2026-12-19T01:52:55.936Z",
  "week": "2026-W51"
}
---

# GuruxDLMS\.c before Hg\.0\.2608\.1701には、リモートの認証されていない攻撃を許容するapdu\_parsePDU\(\)の書き込み脆弱性が含まれている。

- **ID**: CVE\-2026\-155680
- **危険度**: Critical（緊急） (CVSS 9.1)
- **公開**: 2026-12-18

## 概要（機械翻訳）

GuruxDLMS\.c before Hg\.0\.2608\.1701には、apdu\_parsePDU\(\)の書き込み脆弱性が含まれている。これにより、リモートの認証されていない攻撃者が暗号化されていないAARQリクエストを介して8バイトのsourceSystemTitleフィールドをオーバーフローできる。攻撃者は、呼び出しID、アドレス、認証レベル、パスワード記述子を上書きし、セキュリティ状態を壊したり、サーバーをクラッシュさせる前に、大きめのcall\-APタイトルを持つグラフ化されたAARQを送信することができる。は、サーバーがクラッシュする。は、コールされる。

## 原文

GuruxDLMS\.c before 9\.0\.2608\.1701 contains an out\-of\-bounds write vulnerability in apdu\_parsePDU\(\) that allows remote unauthenticated attackers to overflow the 8\-byte sourceSystemTitle field via unciphered AARQ requests\. Attackers can send a crafted AARQ with an oversized calling\-AP\-title before association to overwrite invokeID, addresses, authentication level, and password descriptor, corrupting security state or crashing the server\.

## リンク

- [NVD CVE\-2026\-155680](<https://nvd.nist.gov/vuln/detail/CVE-2026-155680>)
- [修正 \(github\.com\)](<https://github.com/Gurux/GuruxDLMS.c/commit/4046d8bfc70807992b6d310db24b8be2b307312f>)
- [github\.com](<https://github.com/CaffinatedSquirrel-OG/advisories/blob/main/2026-11-gurux-dlms-c.md>)
- [github\.com](<https://github.com/Gurux/GuruxDLMS.c/blob/b14e6e0b5505d90a78d059f3bafd70c91b08f564/development/src/apdu.c#L1710-L1743>)
- [www\.gurux\.fi](<https://www.gurux.fi/release/guruxdlmsc-9026081701>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/guruxdlms-c-before-9.0.2608.1701-out-of-bounds-write-via-aarq-calling-ap-title>)
