---
{
  "uuid": "f4fe59d8-bdbc-45bf-8923-c2d8a4eef5b9",
  "ids": [
    "CVE-2026-159153"
  ],
  "title": "Platypush before 1.4.2 contains a path traversal vulnerability in the unauthenticated GET /resources/<path> route that allows attackers t...",
  "summary": "Platypush before 1.4.2 contains a path traversal vulnerability in the unauthenticated GET /resources/<path> route that allows attackers to read files by bypassing an unnormalized startswith() check. Attackers can send ..%2f sequences to read config.yaml and main.db, then replay plaintext session tokens on /execute with shell.exec to run commands.",
  "titleJa": "1.4.2以前のPlatypushには、認証されていないGET /resources/<path>ルートのパストラバーサル脆弱性が含まれている。",
  "summaryJa": "1.4.2以前のPlatypushには、認証されていないGET /resources/<path>ルートにパストラバーサル脆弱性が含まれている。攻撃者は、非正規化のstartwith()チェックをバイパスすることでファイルを読める。攻撃者は..%2fシーケンスを送信してconfig.yamlとmain.dbを読み、シェル.execで平文セッショントークンを再生してコマンドを実行することができる。。。。",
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
      "url": "https://github.com/blacklight/platypush/security/advisories/GHSA-8722-g7jc-8v8r",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159153",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-159153"
    },
    {
      "kind": "patch",
      "url": "https://github.com/blacklight/platypush/commit/6909191220f949e8965d0577ecfc37ceb9e6ba9c",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://cwasecurity.com/research/platypush-ghsa-8722-g7jc-8v8r/",
      "host": "cwasecurity.com",
      "label": "cwasecurity.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/blacklight/platypush/blob/v1.4.1/platypush/backend/http/app/routes/resources.py#L29-L66",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/blacklight/platypush/releases/tag/v1.4.2",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/platypush-before-1.4.2-unauthenticated-path-traversal-via-resources-route",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-24T00:19:21.163Z",
  "updatedAt": "2026-12-24T00:19:21.163Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# 1\.4\.2以前のPlatypushには、認証されていないGET /resources/&lt;path&gt;ルートのパストラバーサル脆弱性が含まれている。

- **ID**: CVE\-2026\-159153
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-24

## 概要（機械翻訳）

1\.4\.2以前のPlatypushには、認証されていないGET /resources/&lt;path&gt;ルートにパストラバーサル脆弱性が含まれている。攻撃者は、非正規化のstartwith\(\)チェックをバイパスすることでファイルを読める。攻撃者は\.\.%2fシーケンスを送信してconfig\.yamlとmain\.dbを読み、シェル\.execで平文セッショントークンを再生してコマンドを実行することができる。。。。

## 原文

Platypush before 1\.4\.2 contains a path traversal vulnerability in the unauthenticated GET /resources/&lt;path&gt; route that allows attackers to read files by bypassing an unnormalized startswith\(\) check\. Attackers can send \.\.%2f sequences to read config\.yaml and main\.db, then replay plaintext session tokens on /execute with shell\.exec to run commands\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/blacklight/platypush/security/advisories/GHSA-8722-g7jc-8v8r>)
- [NVD CVE\-2026\-159153](<https://nvd.nist.gov/vuln/detail/CVE-2026-159153>)
- [修正 \(github\.com\)](<https://github.com/blacklight/platypush/commit/6909191220f949e8965d0577ecfc37ceb9e6ba9c>)
- [cwasecurity\.com](<https://cwasecurity.com/research/platypush-ghsa-8722-g7jc-8v8r/>)
- [github\.com](<https://github.com/blacklight/platypush/blob/v1.4.1/platypush/backend/http/app/routes/resources.py#L29-L66>)
- [github\.com](<https://github.com/blacklight/platypush/releases/tag/v1.4.2>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/platypush-before-1.4.2-unauthenticated-path-traversal-via-resources-route>)
