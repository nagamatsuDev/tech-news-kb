---
{
  "uuid": "af8fc172-d9ea-4518-aeaa-ab1a9df6ff6b",
  "ids": [
    "CVE-2026-151915"
  ],
  "title": "BaaRai ARTEX before 0.7.1 contains a TOCTOU symlink-following vulnerability in wsWrite, wsMkdir, and wsUpload in server/workspace.go that...",
  "summary": "BaaRai ARTEX before 0.7.1 contains a TOCTOU symlink-following vulnerability in wsWrite, wsMkdir, and wsUpload in server/workspace.go that allows agents to write files outside the workspace. Attackers can plant a symlink in the task directory after the containment check to overwrite keys, other tasks, or host files as the ARTEX server user.",
  "titleJa": "BaaRai ARTEX before 0.7.1には、wsWrite、wsMkdir、wsUploadのTOCTOUシンボリックリンクフォロー脆弱性が含まれている。",
  "summaryJa": "0.7.1以前のBaaRai ARTEXには、wsWrite、wsMkdir、wsUploadのTOCTOUシンボリックリンクフォロー脆弱性が含まれている。エージェントはワークスペース外にファイルを記述できる。攻撃者は、封じ込めチェック後にタスクディレクトリにシンボリックリンクを配置して、キー、その他のタスク、またはホストファイルをARTEXサーバーユーザーとして上書きできます。アタッカーは、アタッカーを操作します。",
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
      "url": "https://github.com/BaaRai/ARTEX/security/advisories/GHSA-3p3q-p7m9-w8f7",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151915",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151915"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/baarai-artex-before-0.7.1-toctou-arbitrary-file-write-via-workspace-symlinks",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-14T22:19:25.870Z",
  "updatedAt": "2026-12-15T18:18:14.067Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# BaaRai ARTEX before 0\.7\.1には、wsWrite、wsMkdir、wsUploadのTOCTOUシンボリックリンクフォロー脆弱性が含まれている。

- **ID**: CVE\-2026\-151915
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-14

## 概要（機械翻訳）

0\.7\.1以前のBaaRai ARTEXには、wsWrite、wsMkdir、wsUploadのTOCTOUシンボリックリンクフォロー脆弱性が含まれている。エージェントはワークスペース外にファイルを記述できる。攻撃者は、封じ込めチェック後にタスクディレクトリにシンボリックリンクを配置して、キー、その他のタスク、またはホストファイルをARTEXサーバーユーザーとして上書きできます。アタッカーは、アタッカーを操作します。

## 原文

BaaRai ARTEX before 0\.7\.1 contains a TOCTOU symlink\-following vulnerability in wsWrite, wsMkdir, and wsUpload in server/workspace\.go that allows agents to write files outside the workspace\. Attackers can plant a symlink in the task directory after the containment check to overwrite keys, other tasks, or host files as the ARTEX server user\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/BaaRai/ARTEX/security/advisories/GHSA-3p3q-p7m9-w8f7>)
- [NVD CVE\-2026\-151915](<https://nvd.nist.gov/vuln/detail/CVE-2026-151915>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/baarai-artex-before-0.7.1-toctou-arbitrary-file-write-via-workspace-symlinks>)
