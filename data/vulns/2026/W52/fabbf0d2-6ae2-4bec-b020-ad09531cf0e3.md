---
{
  "uuid": "fabbf0d2-6ae2-4bec-b020-ad09531cf0e3",
  "ids": [
    "CVE-2019-25788"
  ],
  "title": "wiki-plugin-datalog 0.1.0 before 0.1.6 contains an unauthenticated OS command injection vulnerability in the GET /plugin/datalog/curl rou...",
  "summary": "wiki-plugin-datalog 0.1.0 before 0.1.6 contains an unauthenticated OS command injection vulnerability in the GET /plugin/datalog/curl route in server/server.js. Attackers can send a url parameter containing a single quote followed by shell commands to execute commands with the wiki server process privileges.",
  "titleJa": "wiki-plugin-datalog 0.1.0 before 0.1.6には、GET /plugin/datalog/curlzuwに認証されていないOSコマンドのインジェクション脆弱性が含まれている。",
  "summaryJa": "wiki-plugin-datalog 0.1.0 before 0.1.6は、Server/Server.jsのGET /plugin/datalog/curlルートに、認証されていないOSコマンドインジェクション脆弱性を含んでいる。攻撃者は、単一の引用符を含むURLパラメーターを送信し、シェルコマンドでwikiサーバープロセス特権を持つコマンドを実行することができる。。は、ある。",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2019-25788",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2019-25788"
    },
    {
      "kind": "patch",
      "url": "https://github.com/WardCunningham/wiki-plugin-datalog/commit/020aa6201319e5b76301a61b65268c94dc242fa7",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/WardCunningham/wiki-plugin-datalog/blob/7228c976217a93f24e026fc03c6a115d531b6d2c/server/server.js#L243-L247",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/advisories/GHSA-pm52-wwrw-c282",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://security.snyk.io/vuln/SNYK-JS-WIKIPLUGINDATALOG-449540",
      "host": "security.snyk.io",
      "label": "security.snyk.io"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/wiki-plugin-datalog-0.1.0-before-0.1.6-os-command-injection-via-plugin-datalog-curl",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-22T11:18:24.877Z",
  "updatedAt": "2026-12-22T15:52:21.850Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# wiki\-plugin\-datalog 0\.1\.0 before 0\.1\.6には、GET /plugin/datalog/curlzuwに認証されていないOSコマンドのインジェクション脆弱性が含まれている。

- **ID**: CVE\-2019\-25788
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-22

## 概要（機械翻訳）

wiki\-plugin\-datalog 0\.1\.0 before 0\.1\.6は、Server/Server\.jsのGET /plugin/datalog/curlルートに、認証されていないOSコマンドインジェクション脆弱性を含んでいる。攻撃者は、単一の引用符を含むURLパラメーターを送信し、シェルコマンドでwikiサーバープロセス特権を持つコマンドを実行することができる。。は、ある。

## 原文

wiki\-plugin\-datalog 0\.1\.0 before 0\.1\.6 contains an unauthenticated OS command injection vulnerability in the GET /plugin/datalog/curl route in server/server\.js\. Attackers can send a url parameter containing a single quote followed by shell commands to execute commands with the wiki server process privileges\.

## リンク

- [NVD CVE\-2019\-25788](<https://nvd.nist.gov/vuln/detail/CVE-2019-25788>)
- [修正 \(github\.com\)](<https://github.com/WardCunningham/wiki-plugin-datalog/commit/020aa6201319e5b76301a61b65268c94dc242fa7>)
- [github\.com](<https://github.com/WardCunningham/wiki-plugin-datalog/blob/7228c976217a93f24e026fc03c6a115d531b6d2c/server/server.js#L243-L247>)
- [github\.com](<https://github.com/advisories/GHSA-pm52-wwrw-c282>)
- [security\.snyk\.io](<https://security.snyk.io/vuln/SNYK-JS-WIKIPLUGINDATALOG-449540>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/wiki-plugin-datalog-0.1.0-before-0.1.6-os-command-injection-via-plugin-datalog-curl>)
