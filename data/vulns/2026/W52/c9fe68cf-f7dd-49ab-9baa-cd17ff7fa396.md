---
{
  "uuid": "c9fe68cf-f7dd-49ab-9baa-cd17ff7fa396",
  "ids": [
    "CVE-2026-158897"
  ],
  "title": "tick-stock-panel before 0.1.86 contains a code injection vulnerability that allows unauthenticated attackers to bypass strategy code safe...",
  "summary": "tick-stock-panel before 0.1.86 contains a code injection vulnerability that allows unauthenticated attackers to bypass strategy code safety checks by sending a client-controlled strict flag set to false. Attackers can save Python strategies through POST /api/strategies/code/save, or use dunder attribute chains to evade the AST denylist, and the code runs via exec_module on the host.",
  "titleJa": "0.1.86以前のtick-stock-panelには、認証されていない攻撃者が戦略コードの安全性をバイパスできるコード注入脆弱性が含まれている。",
  "summaryJa": "0.1.86以前のtick-stock-panelには、認証されていない攻撃者がクライアント制御の文字列フラグを偽に送信することで戦略コードの安全性チェックをバイパスできるコード注入脆弱性が含まれている。は偽装である。攻撃者は、POST /api/Strategy/code/saveを介してPython戦略を保存できます。属性チェーンでAST拒否リストを回避し、ホスト上のexec_moduleを介してコードを実行できます。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-158897",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-158897"
    },
    {
      "kind": "patch",
      "url": "https://github.com/shy3130/tick-stock-panel/commit/f470e46f2b1097bf5e8af999d06d9f1a360a2458",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/shy3130/tick-stock-panel/pull/122",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/shy3130/tick-stock-panel/blob/v0.1.85/backend/app/api/strategy.py#L428-L448",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/shy3130/tick-stock-panel/blob/v0.1.85/backend/app/api/strategy.py#L665-L670",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/shy3130/tick-stock-panel/blob/v0.1.85/backend/app/strategy/ai_generator.py#L123-L144",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/shy3130/tick-stock-panel/blob/v0.1.85/backend/app/strategy/engine.py#L171-L178",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/tick-stock-panel-before-0.1.86-code-injection-via-strategy-code-save-endpoint",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-23T15:18:57.410Z",
  "updatedAt": "2026-12-24T20:19:29.480Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# 0\.1\.86以前のtick\-stock\-panelには、認証されていない攻撃者が戦略コードの安全性をバイパスできるコード注入脆弱性が含まれている。

- **ID**: CVE\-2026\-158897
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: Python
- **公開**: 2026-12-23

## 概要（機械翻訳）

0\.1\.86以前のtick\-stock\-panelには、認証されていない攻撃者がクライアント制御の文字列フラグを偽に送信することで戦略コードの安全性チェックをバイパスできるコード注入脆弱性が含まれている。は偽装である。攻撃者は、POST /api/Strategy/code/saveを介してPython戦略を保存できます。属性チェーンでAST拒否リストを回避し、ホスト上のexec\_moduleを介してコードを実行できます。

## 原文

tick\-stock\-panel before 0\.1\.86 contains a code injection vulnerability that allows unauthenticated attackers to bypass strategy code safety checks by sending a client\-controlled strict flag set to false\. Attackers can save Python strategies through POST /api/strategies/code/save, or use dunder attribute chains to evade the AST denylist, and the code runs via exec\_module on the host\.

## リンク

- [NVD CVE\-2026\-158897](<https://nvd.nist.gov/vuln/detail/CVE-2026-158897>)
- [修正 \(github\.com\)](<https://github.com/shy3130/tick-stock-panel/commit/f470e46f2b1097bf5e8af999d06d9f1a360a2458>)
- [修正 \(github\.com\)](<https://github.com/shy3130/tick-stock-panel/pull/122>)
- [github\.com](<https://github.com/shy3130/tick-stock-panel/blob/v0.1.85/backend/app/api/strategy.py#L428-L448>)
- [github\.com](<https://github.com/shy3130/tick-stock-panel/blob/v0.1.85/backend/app/api/strategy.py#L665-L670>)
- [github\.com](<https://github.com/shy3130/tick-stock-panel/blob/v0.1.85/backend/app/strategy/ai_generator.py#L123-L144>)
- [github\.com](<https://github.com/shy3130/tick-stock-panel/blob/v0.1.85/backend/app/strategy/engine.py#L171-L178>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/tick-stock-panel-before-0.1.86-code-injection-via-strategy-code-save-endpoint>)
