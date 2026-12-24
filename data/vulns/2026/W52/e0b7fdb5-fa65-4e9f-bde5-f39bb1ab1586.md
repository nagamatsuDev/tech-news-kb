---
{
  "uuid": "e0b7fdb5-fa65-4e9f-bde5-f39bb1ab1586",
  "ids": [
    "CVE-2026-155818"
  ],
  "title": "Zbtlink WG3526 firmware 26.08.08 and Zbtlink Z8103AX firmware 26.08.06 contain an unauthenticated OS command injection in the set_wifi_cl...",
  "summary": "Zbtlink WG3526 firmware 26.08.08 and Zbtlink Z8103AX firmware 26.08.06 contain an unauthenticated OS command injection in the set_wifi_client operation of the /cgi-bin/webapi CGI interface. The handler inserts the request's macaddr parameter into an awk program without sanitization while handling a request that fails access token validation, so a crafted macaddr value that injects an awk system() call is executed before the access token error is returned. A remote unauthenticated attacker can send a single crafted request to execute arbitrary commands as root, with no credentials, session, or token. Sekoia has observed exploitation attempts against this endpoint since late November.",
  "titleJa": "Zbtlink WG3526ファームウェア26.08およびZbtlink Z8103AXファームウェア26.08.06は、set_wifi_cl.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.c.c.c.c.c.c.c.c.c.cに未認証のOSコマンド注入を含む。",
  "summaryJa": "Zbtlink WG3526ファームウェア26.08およびZbtlink Z8103AXファームウェア26.08.06は、/cgi-bin/webapi CGIインタフェースのset_wifi_クライアント操作に未認証のOSコマンド注入を含む。。ハンドラはアクセストークンの検証に失敗したリクエストを処理しながら、アクセストークンのエラーが返される前に、awksystem()コールを注入するグラフ化されたmacaddr値を実行して、リクエストのmacaddrパラメータをawkプログラムに挿入します。。",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-155818",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-155818"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/zbtlink-wg3526-and-z8103ax-webapi-set-wifi-client-unauthenticated-command-injection",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    },
    {
      "kind": "reference",
      "url": "https://www.zbtlink.com/products/wg3526-smart-wifi-wireless-router-4g-dual-band-gigabit-long-range-router-with-sim-card",
      "host": "www.zbtlink.com",
      "label": "www.zbtlink.com"
    },
    {
      "kind": "reference",
      "url": "https://www.zbtlink.com/products/z8103ax-outdoor-2975mbps-wifi-6-waterproof-router",
      "host": "www.zbtlink.com",
      "label": "www.zbtlink.com"
    }
  ],
  "publishedAt": "2026-12-23T19:18:10.250Z",
  "updatedAt": "2026-12-23T19:18:10.250Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# Zbtlink WG3526ファームウェア26\.08およびZbtlink Z8103AXファームウェア26\.08\.06は、set\_wifi\_cl\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.x\.c\.c\.c\.c\.c\.c\.c\.c\.c\.cに未認証のOSコマンド注入を含む。

- **ID**: CVE\-2026\-155818
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-23

## 概要（機械翻訳）

Zbtlink WG3526ファームウェア26\.08およびZbtlink Z8103AXファームウェア26\.08\.06は、/cgi\-bin/webapi CGIインタフェースのset\_wifi\_クライアント操作に未認証のOSコマンド注入を含む。。ハンドラはアクセストークンの検証に失敗したリクエストを処理しながら、アクセストークンのエラーが返される前に、awksystem\(\)コールを注入するグラフ化されたmacaddr値を実行して、リクエストのmacaddrパラメータをawkプログラムに挿入します。。

## 原文

Zbtlink WG3526 firmware 26\.08\.08 and Zbtlink Z8103AX firmware 26\.08\.06 contain an unauthenticated OS command injection in the set\_wifi\_client operation of the /cgi\-bin/webapi CGI interface\. The handler inserts the request's macaddr parameter into an awk program without sanitization while handling a request that fails access token validation, so a crafted macaddr value that injects an awk system\(\) call is executed before the access token error is returned\. A remote unauthenticated attacker can send a single crafted request to execute arbitrary commands as root, with no credentials, session, or token\. Sekoia has observed exploitation attempts against this endpoint since late November\.

## リンク

- [NVD CVE\-2026\-155818](<https://nvd.nist.gov/vuln/detail/CVE-2026-155818>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/zbtlink-wg3526-and-z8103ax-webapi-set-wifi-client-unauthenticated-command-injection>)
- [www\.zbtlink\.com](<https://www.zbtlink.com/products/wg3526-smart-wifi-wireless-router-4g-dual-band-gigabit-long-range-router-with-sim-card>)
- [www\.zbtlink\.com](<https://www.zbtlink.com/products/z8103ax-outdoor-2975mbps-wifi-6-waterproof-router>)
