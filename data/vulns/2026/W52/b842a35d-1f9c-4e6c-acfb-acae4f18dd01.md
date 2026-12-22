---
{
  "uuid": "b842a35d-1f9c-4e6c-acfb-acae4f18dd01",
  "ids": [
    "CVE-2026-154985"
  ],
  "title": "When a Gitea user or organization blocked a user, the blocked user's collaborations on the blocker's repositories were removed in pages o...",
  "summary": "When a Gitea user or organization blocked a user, the blocked user's collaborations on the blocker's repositories were removed in pages of 25, but every other page was skipped. A blocked user who had been a collaborator on more than 25 repositories of the blocking owner kept their read, write or admin access to the skipped repositories, including private ones, while the block was reported as successful. Stars, watches and issue assignments were left behind in the same way. Blocking now removes all collaborations, stars, watches and issue assignments between the two accounts.",
  "titleJa": "Giteaのユーザーや組織がユーザーをブロックしたとき、ブロックされたユーザーのリポジトリ上のコラボレーションはページまたは.NETページで削除されました。",
  "summaryJa": "Giteaのユーザーや組織がユーザをブロックしたとき、ブロッカーのリポジトリにあるブロックされたユーザのコラボレーションは25ページで削除されたが、他のページはスキップされた。。は、すべてのページがスキップされた。は、ブロックされた。は、ブロックされたが、あるユーザや組織は、ブロックされたユーザと、そのリポジトリは、25ページごとに削除される。は、ブロックされた。は、ブロックされたが、そのページは、ブロックされた。は、ブロックされたが、そのページは、ユーザにない。は、ユーザは、ユーザが、ユーザが、ユーザに、そのユーザは、そのユーザに、そのユーザをブロックされた。、その“ユーザは、その“ユーザ”は、ユーザと、ユーザが、ユーザが、ユーザが、ユーザは、ユーザに、ユーザに、その“ユーザ”、その“ユーザ”は、その“ユーザ”は、ユーザ”は、それぞれ”と、それぞれ、それぞれ、それぞれ、それぞれ、その“ユーザ”、それぞれ、その“ユーザ”は、それぞれ、それぞれ”、その“ユーザが、その“と、それぞれ、あるいは”と、それぞれ”と、と、と、それぞれ、それぞれだ、それぞれだ、それぞれだ”と、と、と、それぞれ”と、それぞれ、それぞれ、それぞれ、それぞれ、それぞれだ、と、それぞれだ、それぞれだ”と、と、それぞれだ、と、と、それぞれだ、と、と、と、それぞれ、それぞれだ。。。。。。。。。。。。。。。。。。。、ユーザが、ユーザが、ユーザが、ユーザが、ユーザが、ユーザが、ユーザが“だ。。”、ユーザが、ユーザが、ユーザが、その、その““““““だ”、ユーザが、ユーザが、ユーザが、その“だ”、ユーザが、その、その、”、”、ユーザが”、ユーザが、その、その、その“”、ユーザが、その、その、と、と、”、”、と、その、と、”、ユーザが、”、と、と、だ、だ。。。。。。。。。。、”、”、ユーザが、”、”、”、”、”、”、”、”、”、”、”、”、”、”、”、”、”ブロック所有者の25以上のリポジトリで協力していたブロックされたユーザは、読み取り、書き込み、または管理者は、プライベートリポジトリを含むスキップされたリポジトリにアクセスした。ブロックは成功したと報告された。ブロックは、................... :............................................................................................................................................................... ブロックは、.................................................... 星、時計、発行物は同じように取り残された。星は、星が、星は、星が、星は、星が、星は、星は、同じ方法で取り残された。星は、星は、星が、星は、星は、星が、星は、星は、星が、星は、星は、星が、星は、同じ。。。。。。、星は、星は、星は、星は、星は、星は、星は、星、星、星は、星、星は、星は、星、星、星は、星は、同じ。は、星は、星は、同じ。。、星は、星は、星は、星は、星は、星は、星は、同じ。。、星は、星は、星は、星は、星は、同じ。。。、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、と、同じ。。。。。。、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、と、同じ。、と、と、と、同じ。、と、と、同じ、同じ。。。。、星は、星は、星は、星は、同じ。、同じ、と、同じ、星は、星は、同じ、星は、星は、同じ、星は、星は、同じ、同じ、同じ、同じ、同じ、同じ、同じ、同じ、同じ、同じ、同じ、同じ。。。。。。。。。。、星は、星は、星は、星は、星は、同じ、星は、星は、星は、星は、同じ、星は、同じ、同じ、と、、と、星は、同じ、同じ、同じ、同じ、同じ、同じ、と、同じ、と、と、と、と、と、と、と、と、と、と、と、と、と、と、と、と、と",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://github.com/go-gitea/gitea/security/advisories/GHSA-vpmc-c96f-hmx5",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-154985",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-154985"
    },
    {
      "kind": "patch",
      "url": "https://github.com/go-gitea/gitea/pull/40781",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/go-gitea/gitea/pull/40819",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://blog.gitea.com/release-of-28.5.0/",
      "host": "blog.gitea.com",
      "label": "blog.gitea.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/go-gitea/gitea/releases/tag/v28.5.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-20T21:15:43.350Z",
  "updatedAt": "2026-12-21T22:19:26.540Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# Giteaのユーザーや組織がユーザーをブロックしたとき、ブロックされたユーザーのリポジトリ上のコラボレーションはページまたは\.NETページで削除されました。

- **ID**: CVE\-2026\-154985
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-20

## 概要（機械翻訳）

Giteaのユーザーや組織がユーザをブロックしたとき、ブロッカーのリポジトリにあるブロックされたユーザのコラボレーションは25ページで削除されたが、他のページはスキップされた。。は、すべてのページがスキップされた。は、ブロックされた。は、ブロックされたが、あるユーザや組織は、ブロックされたユーザと、そのリポジトリは、25ページごとに削除される。は、ブロックされた。は、ブロックされたが、そのページは、ブロックされた。は、ブロックされたが、そのページは、ユーザにない。は、ユーザは、ユーザが、ユーザが、ユーザに、そのユーザは、そのユーザに、そのユーザをブロックされた。、その“ユーザは、その“ユーザ”は、ユーザと、ユーザが、ユーザが、ユーザが、ユーザは、ユーザに、ユーザに、その“ユーザ”、その“ユーザ”は、その“ユーザ”は、ユーザ”は、それぞれ”と、それぞれ、それぞれ、それぞれ、それぞれ、その“ユーザ”、それぞれ、その“ユーザ”は、それぞれ、それぞれ”、その“ユーザが、その“と、それぞれ、あるいは”と、それぞれ”と、と、と、それぞれ、それぞれだ、それぞれだ、それぞれだ”と、と、と、それぞれ”と、それぞれ、それぞれ、それぞれ、それぞれ、それぞれだ、と、それぞれだ、それぞれだ”と、と、それぞれだ、と、と、それぞれだ、と、と、と、それぞれ、それぞれだ。。。。。。。。。。。。。。。。。。。、ユーザが、ユーザが、ユーザが、ユーザが、ユーザが、ユーザが、ユーザが“だ。。”、ユーザが、ユーザが、ユーザが、その、その““““““だ”、ユーザが、ユーザが、ユーザが、その“だ”、ユーザが、その、その、”、”、ユーザが”、ユーザが、その、その、その“”、ユーザが、その、その、と、と、”、”、と、その、と、”、ユーザが、”、と、と、だ、だ。。。。。。。。。。、”、”、ユーザが、”、”、”、”、”、”、”、”、”、”、”、”、”、”、”、”、”ブロック所有者の25以上のリポジトリで協力していたブロックされたユーザは、読み取り、書き込み、または管理者は、プライベートリポジトリを含むスキップされたリポジトリにアクセスした。ブロックは成功したと報告された。ブロックは、\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \:\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. ブロックは、\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. 星、時計、発行物は同じように取り残された。星は、星が、星は、星が、星は、星が、星は、星は、同じ方法で取り残された。星は、星は、星が、星は、星は、星が、星は、星は、星が、星は、星は、星が、星は、同じ。。。。。。、星は、星は、星は、星は、星は、星は、星は、星、星、星は、星、星は、星は、星、星、星は、星は、同じ。は、星は、星は、同じ。。、星は、星は、星は、星は、星は、星は、星は、同じ。。、星は、星は、星は、星は、星は、同じ。。。、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、と、同じ。。。。。。、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、星は、と、同じ。、と、と、と、同じ。、と、と、同じ、同じ。。。。、星は、星は、星は、星は、同じ。、同じ、と、同じ、星は、星は、同じ、星は、星は、同じ、星は、星は、同じ、同じ、同じ、同じ、同じ、同じ、同じ、同じ、同じ、同じ、同じ、同じ。。。。。。。。。。、星は、星は、星は、星は、星は、同じ、星は、星は、星は、星は、同じ、星は、同じ、同じ、と、、と、星は、同じ、同じ、同じ、同じ、同じ、同じ、と、同じ、と、と、と、と、と、と、と、と、と、と、と、と、と、と、と、と、と

## 原文

When a Gitea user or organization blocked a user, the blocked user's collaborations on the blocker's repositories were removed in pages of 25, but every other page was skipped\. A blocked user who had been a collaborator on more than 25 repositories of the blocking owner kept their read, write or admin access to the skipped repositories, including private ones, while the block was reported as successful\. Stars, watches and issue assignments were left behind in the same way\. Blocking now removes all collaborations, stars, watches and issue assignments between the two accounts\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/go-gitea/gitea/security/advisories/GHSA-vpmc-c96f-hmx5>)
- [NVD CVE\-2026\-154985](<https://nvd.nist.gov/vuln/detail/CVE-2026-154985>)
- [修正 \(github\.com\)](<https://github.com/go-gitea/gitea/pull/40781>)
- [修正 \(github\.com\)](<https://github.com/go-gitea/gitea/pull/40819>)
- [blog\.gitea\.com](<https://blog.gitea.com/release-of-28.5.0/>)
- [github\.com](<https://github.com/go-gitea/gitea/releases/tag/v28.5.0>)
