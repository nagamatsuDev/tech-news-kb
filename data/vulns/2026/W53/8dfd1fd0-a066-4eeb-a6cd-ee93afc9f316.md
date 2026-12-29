---
{
  "uuid": "8dfd1fd0-a066-4eeb-a6cd-ee93afc9f316",
  "ids": [
    "CVE-2026-160872"
  ],
  "title": "Little Backup Box through 1.0.0 contains an OS command injection vulnerability in exec_command() in scripts/cmd.php that allows unauthent...",
  "summary": "Little Backup Box through 1.0.0 contains an OS command injection vulnerability in exec_command() in scripts/cmd.php that allows unauthenticated attackers to run commands via PARAM2. Attackers can inject $() or backtick substitution that survives quoting inside sh -c, executing commands as root through www-data's passwordless sudo.",
  "titleJa": "小さなバックアップボックス 1.0.0 には、スクリプトの exec_command() に OS コマンドのインジェクションの脆弱性が含まれています。",
  "summaryJa": "小さなバックアップボックスから1.0.0.0までには、スクリプト/cmd.phpのexec_command()にOSコマンドインジェクション脆弱性があり、非認証の攻撃者がPARAM2経由でコマンドを実行できる。は実行が可能だ。.....。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。攻撃者は$()またはsh-cの内部で引用を継続するバックティック置換を注入し、wew-dataのパスワードレスsudoを通してルートとしてコマンドを実行することができる。。は$()で、$()、または、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$()、$、$、$、$、$、$、$、$()、$、$、$、$、$、$、$。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/outdoorbits/little-backup-box/security/advisories/GHSA-xvxv-mqgx-55xq",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160872",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160872"
    },
    {
      "kind": "patch",
      "url": "https://github.com/outdoorbits/little-backup-box/commit/eab195dc075516d103481af4dc324f871d37977e",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/outdoorbits/little-backup-box/blob/v1.0.0/scripts/cmd.php#L334",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/outdoorbits/little-backup-box/blob/v1.0.0/scripts/cmd.php#L550",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/outdoorbits/little-backup-box/blob/v1.0.0/scripts/sub-security.php#L20-L32",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/little-backup-box-through-1.0.0-os-command-injection-via-param2-in-cmd-php",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-28T16:20:00.273Z",
  "updatedAt": "2026-12-28T21:18:23.630Z",
  "firstSeenAt": "2026-12-29T04:33:02.648Z",
  "week": "2026-W53"
}
---

# 小さなバックアップボックス 1\.0\.0 には、スクリプトの exec\_command\(\) に OS コマンドのインジェクションの脆弱性が含まれています。

- **ID**: CVE\-2026\-160872
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: PHP
- **公開**: 2026-12-28

## 概要（機械翻訳）

小さなバックアップボックスから1\.0\.0\.0までには、スクリプト/cmd\.phpのexec\_command\(\)にOSコマンドインジェクション脆弱性があり、非認証の攻撃者がPARAM2経由でコマンドを実行できる。は実行が可能だ。\.\.\.\.\.。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。攻撃者は\$\(\)またはsh\-cの内部で引用を継続するバックティック置換を注入し、wew\-dataのパスワードレスsudoを通してルートとしてコマンドを実行することができる。。は\$\(\)で、\$\(\)、または、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$\(\)、\$、\$、\$、\$、\$、\$、\$、\$\(\)、\$、\$、\$、\$、\$、\$、\$。

## 原文

Little Backup Box through 1\.0\.0 contains an OS command injection vulnerability in exec\_command\(\) in scripts/cmd\.php that allows unauthenticated attackers to run commands via PARAM2\. Attackers can inject \$\(\) or backtick substitution that survives quoting inside sh \-c, executing commands as root through www\-data's passwordless sudo\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/outdoorbits/little-backup-box/security/advisories/GHSA-xvxv-mqgx-55xq>)
- [NVD CVE\-2026\-160872](<https://nvd.nist.gov/vuln/detail/CVE-2026-160872>)
- [修正 \(github\.com\)](<https://github.com/outdoorbits/little-backup-box/commit/eab195dc075516d103481af4dc324f871d37977e>)
- [github\.com](<https://github.com/outdoorbits/little-backup-box/blob/v1.0.0/scripts/cmd.php#L334>)
- [github\.com](<https://github.com/outdoorbits/little-backup-box/blob/v1.0.0/scripts/cmd.php#L550>)
- [github\.com](<https://github.com/outdoorbits/little-backup-box/blob/v1.0.0/scripts/sub-security.php#L20-L32>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/little-backup-box-through-1.0.0-os-command-injection-via-param2-in-cmd-php>)
