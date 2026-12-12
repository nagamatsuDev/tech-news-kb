---
{
  "uuid": "d98cbc8a-dc97-4eb9-bafb-40d715a7ae9f",
  "ids": [
    "CVE-2026-149667"
  ],
  "title": "An Otter Wiki 2.2.0 before 2.27.0 contains an improper link resolution vulnerability in Wiki.upload_attachments that allows attackers wit...",
  "summary": "An Otter Wiki 2.2.0 before 2.27.0 contains an improper link resolution vulnerability in Wiki.upload_attachments that allows attackers with upload permission to write files into the repository's .git directory. Attackers can push a symlink pointing at .git via git smart HTTP, then upload an attachment named config to overwrite .git/config and execute commands on the server.",
  "titleJa": "Otter Wiki 2.2.0 before 2.27.0には、Wiki.upload_attachmentsに不適切なリンク解決脆弱性がある。",
  "summaryJa": "2.27.0以前のOtter Wiki 2.2.0には、Wiki.upload_attachmentsに不適切なリンク解決脆弱性があり、アップロード許可を持つ攻撃者はリポジトリの.gitディレクトリにファイルを記述できる。..攻撃者は、gitsmart HTTP経由で.gitを指し示すsymlinkをプッシュし、configという添付ファイルをアップロードして、.git/configを上書きし、サーバー上でコマンドを実行することができる。.。",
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
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149667",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149667"
    },
    {
      "kind": "patch",
      "url": "https://github.com/redimp/otterwiki/commit/08046c1d814a233589286ac4da84a9988c9ec610",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/redimp/otterwiki/blob/v2.26.3/otterwiki/remote.py#L12-L28",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/redimp/otterwiki/blob/v2.26.3/otterwiki/wiki.py#L1460-L1481",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/redimp/otterwiki/blob/v2.26.3/otterwiki/wiki.py#L1661-L1690",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/redimp/otterwiki/releases/tag/v2.27.0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/an-otter-wiki-2.2.0-before-2.27.0-link-following-via-attachment-upload",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-10T16:17:47.463Z",
  "updatedAt": "2026-12-11T20:29:15.527Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# Otter Wiki 2\.2\.0 before 2\.27\.0には、Wiki\.upload\_attachmentsに不適切なリンク解決脆弱性がある。

- **ID**: CVE\-2026\-149667
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-10

## 概要（機械翻訳）

2\.27\.0以前のOtter Wiki 2\.2\.0には、Wiki\.upload\_attachmentsに不適切なリンク解決脆弱性があり、アップロード許可を持つ攻撃者はリポジトリの\.gitディレクトリにファイルを記述できる。\.\.攻撃者は、gitsmart HTTP経由で\.gitを指し示すsymlinkをプッシュし、configという添付ファイルをアップロードして、\.git/configを上書きし、サーバー上でコマンドを実行することができる。\.。

## 原文

An Otter Wiki 2\.2\.0 before 2\.27\.0 contains an improper link resolution vulnerability in Wiki\.upload\_attachments that allows attackers with upload permission to write files into the repository's \.git directory\. Attackers can push a symlink pointing at \.git via git smart HTTP, then upload an attachment named config to overwrite \.git/config and execute commands on the server\.

## リンク

- [NVD CVE\-2026\-149667](<https://nvd.nist.gov/vuln/detail/CVE-2026-149667>)
- [修正 \(github\.com\)](<https://github.com/redimp/otterwiki/commit/08046c1d814a233589286ac4da84a9988c9ec610>)
- [github\.com](<https://github.com/redimp/otterwiki/blob/v2.26.3/otterwiki/remote.py#L12-L28>)
- [github\.com](<https://github.com/redimp/otterwiki/blob/v2.26.3/otterwiki/wiki.py#L1460-L1481>)
- [github\.com](<https://github.com/redimp/otterwiki/blob/v2.26.3/otterwiki/wiki.py#L1661-L1690>)
- [github\.com](<https://github.com/redimp/otterwiki/releases/tag/v2.27.0>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/an-otter-wiki-2.2.0-before-2.27.0-link-following-via-attachment-upload>)
