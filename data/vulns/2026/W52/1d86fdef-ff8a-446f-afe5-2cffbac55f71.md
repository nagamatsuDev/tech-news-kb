---
{
  "uuid": "1d86fdef-ff8a-446f-afe5-2cffbac55f71",
  "ids": [
    "CVE-2020-37295"
  ],
  "title": "node-git-lib through 1.6.0 contains an OS command injection vulnerability in the add() function in git.js that concatenates the files arg...",
  "summary": "node-git-lib through 1.6.0 contains an OS command injection vulnerability in the add() function in git.js that concatenates the files argument into a git add command. Attackers who control the value passed to add() can inject shell metacharacters such as semicolons to execute operating system commands with Node.js process privileges.",
  "titleJa": "node-git-lib through 1.6.0には、git.jsのadd()関数にOSコマンドのインジェクション脆弱性が含まれている。",
  "summaryJa": "node-git-lib through 1.6.0には、git addコマンドにファイルを連結するgit.jsのadd()関数にOSコマンドインジェクション脆弱性が含まれている。add()に渡される値を制御するアタッカーは、semコロンのようなシェルメタ文字を注入して、Node.jsプロセスプライバシを持つオペレーティングシステムコマンドを実行することができる。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2020-37295",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2020-37295"
    },
    {
      "kind": "patch",
      "url": "https://github.com/joeyism/node-git-lib/pull/5",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/joeyism/node-git-lib/blob/v1.6.0/git.js#L11-L22",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/joeyism/node-git-lib/issues/2",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/node-git-lib-through-1.6.0-os-command-injection-via-add-files-argument",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-24T14:19:32.363Z",
  "updatedAt": "2026-12-24T14:19:32.363Z",
  "firstSeenAt": "2026-12-25T02:53:11.845Z",
  "week": "2026-W52"
}
---

# node\-git\-lib through 1\.6\.0には、git\.jsのadd\(\)関数にOSコマンドのインジェクション脆弱性が含まれている。

- **ID**: CVE\-2020\-37295
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: JavaScript/TypeScript
- **公開**: 2026-12-24

## 概要（機械翻訳）

node\-git\-lib through 1\.6\.0には、git addコマンドにファイルを連結するgit\.jsのadd\(\)関数にOSコマンドインジェクション脆弱性が含まれている。add\(\)に渡される値を制御するアタッカーは、semコロンのようなシェルメタ文字を注入して、Node\.jsプロセスプライバシを持つオペレーティングシステムコマンドを実行することができる。

## 原文

node\-git\-lib through 1\.6\.0 contains an OS command injection vulnerability in the add\(\) function in git\.js that concatenates the files argument into a git add command\. Attackers who control the value passed to add\(\) can inject shell metacharacters such as semicolons to execute operating system commands with Node\.js process privileges\.

## リンク

- [NVD CVE\-2020\-37295](<https://nvd.nist.gov/vuln/detail/CVE-2020-37295>)
- [修正 \(github\.com\)](<https://github.com/joeyism/node-git-lib/pull/5>)
- [github\.com](<https://github.com/joeyism/node-git-lib/blob/v1.6.0/git.js#L11-L22>)
- [github\.com](<https://github.com/joeyism/node-git-lib/issues/2>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/node-git-lib-through-1.6.0-os-command-injection-via-add-files-argument>)
