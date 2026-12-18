---
{
  "uuid": "ebe8dc6b-169e-4b60-adcb-bbacf29be499",
  "ids": [
    "CVE-2026-151883"
  ],
  "title": "BaaRai ARTEX before 0.7.2 contains a time-of-check time-of-use race condition in the workspace file API that allows untrusted agents to r...",
  "summary": "BaaRai ARTEX before 0.7.2 contains a time-of-check time-of-use race condition in the workspace file API that allows untrusted agents to reach denied platform-internal directories by swapping a file for a symlink after the Lstat check. Attackers can toggle a workspace file between a regular file and an in-root symlink, or use hard links, to make the panel read or overwrite the MITM CA private key, captured traffic, and audit logs.",
  "titleJa": "BaaRai ARTEX before 0.7.2には、ワークスペースファイルのAPIにタイムオブチェックのタイムオブユース条件が含まれています。",
  "summaryJa": "BaaRai ARTEX before 0.7.2には、ワークスペースファイルAPIにタイムオブチェックの競合条件が含まれている。これにより、信頼できないエージェントは、Lstatチェック後にシンボリックリンクにファイルを交換することで、プラットフォーム内部ディレクトリに到達できる。。は、.......の... が...... が... 実行可能になる。。.........................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................         ...     ...     ...       攻撃者は通常のファイルとルート内のシンボリックリンクの間のワークスペースファイルを切り替えたり、ハードリンクを使用して、パネルにMITM CA秘密鍵、キャプチャされたトラフィック、および監査ログを読み取りまたは上書きさせることができます。。アタッカーは、通常のファイルとルート内シンボリックリンクを切り替える。アタッカーは、通常のファイルは、通常のファイルと接続されたファイルに切り替えることができる。。。。。 ]] は、 は、通常のファイルは、通常のファイルは、通常のファイルは、通常のファイルと、通常のファイルに格納される。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://github.com/BaaRai/ARTEX/security/advisories/GHSA-hcmg-76vw-8c4v",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151883",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151883"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/baarai-artex-before-0.7.2-toctou-symlink-race-in-workspace-file-api",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-14T22:19:20.937Z",
  "updatedAt": "2026-12-17T16:36:18.873Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# BaaRai ARTEX before 0\.7\.2には、ワークスペースファイルのAPIにタイムオブチェックのタイムオブユース条件が含まれています。

- **ID**: CVE\-2026\-151883
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-14

## 概要（機械翻訳）

BaaRai ARTEX before 0\.7\.2には、ワークスペースファイルAPIにタイムオブチェックの競合条件が含まれている。これにより、信頼できないエージェントは、Lstatチェック後にシンボリックリンクにファイルを交換することで、プラットフォーム内部ディレクトリに到達できる。。は、\.\.\.\.\.\.\.の\.\.\. が\.\.\.\.\.\. が\.\.\. 実行可能になる。。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.         \.\.\.     \.\.\.     \.\.\.       攻撃者は通常のファイルとルート内のシンボリックリンクの間のワークスペースファイルを切り替えたり、ハードリンクを使用して、パネルにMITM CA秘密鍵、キャプチャされたトラフィック、および監査ログを読み取りまたは上書きさせることができます。。アタッカーは、通常のファイルとルート内シンボリックリンクを切り替える。アタッカーは、通常のファイルは、通常のファイルと接続されたファイルに切り替えることができる。。。。。 \]\] は、 は、通常のファイルは、通常のファイルは、通常のファイルは、通常のファイルと、通常のファイルに格納される。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。

## 原文

BaaRai ARTEX before 0\.7\.2 contains a time\-of\-check time\-of\-use race condition in the workspace file API that allows untrusted agents to reach denied platform\-internal directories by swapping a file for a symlink after the Lstat check\. Attackers can toggle a workspace file between a regular file and an in\-root symlink, or use hard links, to make the panel read or overwrite the MITM CA private key, captured traffic, and audit logs\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/BaaRai/ARTEX/security/advisories/GHSA-hcmg-76vw-8c4v>)
- [NVD CVE\-2026\-151883](<https://nvd.nist.gov/vuln/detail/CVE-2026-151883>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/baarai-artex-before-0.7.2-toctou-symlink-race-in-workspace-file-api>)
