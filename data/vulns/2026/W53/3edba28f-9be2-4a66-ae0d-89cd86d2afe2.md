---
{
  "uuid": "3edba28f-9be2-4a66-ae0d-89cd86d2afe2",
  "ids": [
    "CVE-2026-160672"
  ],
  "title": "Magic before 24.5.19 contains a credential disclosure vulnerability that allows sandboxed Hyperlambda to set arbitrary response headers t...",
  "summary": "Magic before 24.5.19 contains a credential disclosure vulnerability that allows sandboxed Hyperlambda to set arbitrary response headers through the response.headers.set slot in SetHeader.cs. Remote attackers can post a form to a public sandbox endpoint to plant Report-To and NEL policies in an administrator's Chromium-based browser. The browser then reports later request URLs to the attacker, exposing the administrator's username and password from the /magic/system/auth/authenticate query string.",
  "titleJa": "24.5.19以前のマジックには、サンドボックス化されたハイパーラムダが.NET CoreにJJRaryレスポンスヘッダーを設定できる認証情報開示脆弱性が含まれている。",
  "summaryJa": "24.5.19以前のマジックには、サンドボックス化されたハイパーラムダがSetHeader.csのresponse.headers.setスロットを通してHgbraryレスポンスヘッダーを設定できるクレデンシャルディスクロージャー脆弱性が含まれている。。は、...の..をセットする。は、..が.の.. に n が nbpfp が nbp の が nbp の nbpbp が である。nbp は、nppp が が が nbp が が nbp が が が が nbp が が nb が が が が が nb が d が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が になる。。になる。になる。。。。が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が がなくなる。。になる。になる。になる。。。。。。。。。。。。。。。。。。。。。。。。。。。。 が が が が が が、m が が が が が が 。が、 。。。。     。  。 が 。。。リモート攻撃者は公開サンドボックスエンドポイントにフォームを投稿して、管理者のクロムベースのブラウザにReport-ToおよびNELポリシーを配置できます。。は、公開サンドボックスのエンドポイントに送信される。は、公開サンドボックスに格納されるが、これは、公開のブラウザが受信したレポートを受信し、受信したメールを受信し、受信したメールを受信し、受信できる。。。は、公開できる。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。ブラウザは後になってアタッカーにURLをリクエストし、/magic/system/auth/authenticateクエリの文字列から管理者のユーザ名とパスワードを公開します。。は、ブラウザがアタッカーに報告します。ブラウザは、アタッカーは、アタッカーにリクエストするURLを報告します。は、/magic/system/auth/authenticateクエリの文字列から管理者のユーザ名とパスワードを公開します。。は、ブラウザは、ブラウザは、アタッカーに送信される。は、ブラウザは、アタッカーは、アタッカーは、アタッカーは、アタッカーが、アタッカーは、アタクロードは、ユーザに通知される。は、アタク。は、ブラウザは、ブラウザは、ブラウザは、アタク。は、ブラウザは、ブラウザは、アタク。は、アタク。は、アタク。は、ブラウザは、ブラウザは、ブラウザは、アタク。は、アタク。は、ブラウザは、ブラウザは、ブラウザは、アタク。は、アタク。は、ブラウザは、アナ。は、アナブ。は、アタク。は、ブラウザは、アタクは、アタは、ブラウザは、ブラウザは、アタは、ブラウザは、アナは、アナは、ア。は、アタは、アナ。は、アタは、ユーザは、アタは、アタは、ユーザは、ユーザは、アタは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、その。、ユーザは、ユーザは、セキュリティは、と、と、その。。。。。。。は、と、セキュリティは、とははは、と、と、と、と、と、は、とは、とは、とは、は、と、とは",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160672",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160672"
    },
    {
      "kind": "patch",
      "url": "https://github.com/polterguy/magic/commit/85710650c7559d4ed9277deb07c8d2e3f339462a",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/polterguy/magic/pull/520",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/polterguy/magic/blob/v24.5.17/frontend/src/shared/api/index.ts#L170-L178",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/polterguy/magic/blob/v24.5.17/plugins/magic.endpoint/magic.endpoint/magic.endpoint.services/slots/headers/SetHeader.cs#L28-L35",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/polterguy/magic/releases/tag/v24.5.19",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/magic-before-24.5.19-credential-disclosure-via-report-to-and-nel-headers",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-28T02:19:23.897Z",
  "updatedAt": "2026-12-28T21:18:20.003Z",
  "firstSeenAt": "2026-12-28T02:39:05.952Z",
  "week": "2026-W53"
}
---

# 24\.5\.19以前のマジックには、サンドボックス化されたハイパーラムダが\.NET CoreにJJRaryレスポンスヘッダーを設定できる認証情報開示脆弱性が含まれている。

- **ID**: CVE\-2026\-160672
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-28

## 概要（機械翻訳）

24\.5\.19以前のマジックには、サンドボックス化されたハイパーラムダがSetHeader\.csのresponse\.headers\.setスロットを通してHgbraryレスポンスヘッダーを設定できるクレデンシャルディスクロージャー脆弱性が含まれている。。は、\.\.\.の\.\.をセットする。は、\.\.が\.の\.\. に n が nbpfp が nbp の が nbp の nbpbp が である。nbp は、nppp が が が nbp が が nbp が が が が nbp が が nb が が が が が nb が d が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が になる。。になる。になる。。。。が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が が がなくなる。。になる。になる。になる。。。。。。。。。。。。。。。。。。。。。。。。。。。。 が が が が が が、m が が が が が が 。が、 。。。。     。  。 が 。。。リモート攻撃者は公開サンドボックスエンドポイントにフォームを投稿して、管理者のクロムベースのブラウザにReport\-ToおよびNELポリシーを配置できます。。は、公開サンドボックスのエンドポイントに送信される。は、公開サンドボックスに格納されるが、これは、公開のブラウザが受信したレポートを受信し、受信したメールを受信し、受信したメールを受信し、受信できる。。。は、公開できる。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。ブラウザは後になってアタッカーにURLをリクエストし、/magic/system/auth/authenticateクエリの文字列から管理者のユーザ名とパスワードを公開します。。は、ブラウザがアタッカーに報告します。ブラウザは、アタッカーは、アタッカーにリクエストするURLを報告します。は、/magic/system/auth/authenticateクエリの文字列から管理者のユーザ名とパスワードを公開します。。は、ブラウザは、ブラウザは、アタッカーに送信される。は、ブラウザは、アタッカーは、アタッカーは、アタッカーは、アタッカーが、アタッカーは、アタクロードは、ユーザに通知される。は、アタク。は、ブラウザは、ブラウザは、ブラウザは、アタク。は、ブラウザは、ブラウザは、アタク。は、アタク。は、アタク。は、ブラウザは、ブラウザは、ブラウザは、アタク。は、アタク。は、ブラウザは、ブラウザは、ブラウザは、アタク。は、アタク。は、ブラウザは、アナ。は、アナブ。は、アタク。は、ブラウザは、アタクは、アタは、ブラウザは、ブラウザは、アタは、ブラウザは、アナは、アナは、ア。は、アタは、アナ。は、アタは、ユーザは、アタは、アタは、ユーザは、ユーザは、アタは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、ユーザは、その。、ユーザは、ユーザは、セキュリティは、と、と、その。。。。。。。は、と、セキュリティは、とははは、と、と、と、と、と、は、とは、とは、とは、は、と、とは

## 原文

Magic before 24\.5\.19 contains a credential disclosure vulnerability that allows sandboxed Hyperlambda to set arbitrary response headers through the response\.headers\.set slot in SetHeader\.cs\. Remote attackers can post a form to a public sandbox endpoint to plant Report\-To and NEL policies in an administrator's Chromium\-based browser\. The browser then reports later request URLs to the attacker, exposing the administrator's username and password from the /magic/system/auth/authenticate query string\.

## リンク

- [NVD CVE\-2026\-160672](<https://nvd.nist.gov/vuln/detail/CVE-2026-160672>)
- [修正 \(github\.com\)](<https://github.com/polterguy/magic/commit/85710650c7559d4ed9277deb07c8d2e3f339462a>)
- [修正 \(github\.com\)](<https://github.com/polterguy/magic/pull/520>)
- [github\.com](<https://github.com/polterguy/magic/blob/v24.5.17/frontend/src/shared/api/index.ts#L170-L178>)
- [github\.com](<https://github.com/polterguy/magic/blob/v24.5.17/plugins/magic.endpoint/magic.endpoint/magic.endpoint.services/slots/headers/SetHeader.cs#L28-L35>)
- [github\.com](<https://github.com/polterguy/magic/releases/tag/v24.5.19>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/magic-before-24.5.19-credential-disclosure-via-report-to-and-nel-headers>)
