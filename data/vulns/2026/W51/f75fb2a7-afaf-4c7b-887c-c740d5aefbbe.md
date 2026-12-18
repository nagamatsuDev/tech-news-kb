---
{
  "uuid": "f75fb2a7-afaf-4c7b-887c-c740d5aefbbe",
  "ids": [
    "CVE-2026-154143"
  ],
  "title": "A vulnerability has been found in HestiaCP up to 1.10.5.",
  "summary": "A vulnerability has been found in HestiaCP up to 1.10.5. This affects the function is_format_valid of the file func/main.sh of the component Web Domain Proxy. The manipulation of the argument v_proxy_ext leads to os command injection. Remote exploitation of the attack is possible. The exploit has been disclosed to the public and may be used. Upgrading to version 1.10.6 is able to mitigate this issue. The identifier of the patch is 387c21244709ee043928959a69117015ff16cf3a. It is recommended to upgrade the affected component.",
  "titleJa": "HestiaCPでは最大1.10.5まで脆弱性が発見された。",
  "summaryJa": "HestiaCPでは最大1.10.5まで脆弱性が発見された。。これは、Webドメインプロキシのコンポーネントのfunc/main.shファイルの関数is_format_validに影響を与えます。HgGument v_proxy_ext の操作は、コマンドの注入につながります。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.9,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H",
  "os": [],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/hestiacp/hestiacp/security/advisories/GHSA-q3m6-6pq7-2vgr",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-154143",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-154143"
    },
    {
      "kind": "patch",
      "url": "https://github.com/hestiacp/hestiacp/commit/387c21244709ee043928959a69117015ff16cf3a",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/hestiacp/hestiacp/pull/5768",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/hestiacp/hestiacp/",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/hestiacp/hestiacp/releases/tag/1.10.6",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-154143",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1129806",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/459396",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-12-16T21:22:21.730Z",
  "updatedAt": "2026-12-17T19:18:36.650Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# HestiaCPでは最大1\.10\.5まで脆弱性が発見された。

- **ID**: CVE\-2026\-154143
- **危険度**: Critical（緊急） (CVSS 9.9)
- **公開**: 2026-12-16

## 概要（機械翻訳）

HestiaCPでは最大1\.10\.5まで脆弱性が発見された。。これは、Webドメインプロキシのコンポーネントのfunc/main\.shファイルの関数is\_format\_validに影響を与えます。HgGument v\_proxy\_ext の操作は、コマンドの注入につながります。。

## 原文

A vulnerability has been found in HestiaCP up to 1\.10\.5\. This affects the function is\_format\_valid of the file func/main\.sh of the component Web Domain Proxy\. The manipulation of the argument v\_proxy\_ext leads to os command injection\. Remote exploitation of the attack is possible\. The exploit has been disclosed to the public and may be used\. Upgrading to version 1\.10\.6 is able to mitigate this issue\. The identifier of the patch is 387c21244709ee043928959a69117015ff16cf3a\. It is recommended to upgrade the affected component\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/hestiacp/hestiacp/security/advisories/GHSA-q3m6-6pq7-2vgr>)
- [NVD CVE\-2026\-154143](<https://nvd.nist.gov/vuln/detail/CVE-2026-154143>)
- [修正 \(github\.com\)](<https://github.com/hestiacp/hestiacp/commit/387c21244709ee043928959a69117015ff16cf3a>)
- [修正 \(github\.com\)](<https://github.com/hestiacp/hestiacp/pull/5768>)
- [github\.com](<https://github.com/hestiacp/hestiacp/>)
- [github\.com](<https://github.com/hestiacp/hestiacp/releases/tag/1.10.6>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-154143>)
- [vuldb\.com](<https://vuldb.com/submit/1129806>)
- [vuldb\.com](<https://vuldb.com/vuln/459396>)
