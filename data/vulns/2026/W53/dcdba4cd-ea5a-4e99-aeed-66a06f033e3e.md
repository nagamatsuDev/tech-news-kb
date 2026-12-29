---
{
  "uuid": "dcdba4cd-ea5a-4e99-aeed-66a06f033e3e",
  "ids": [
    "CVE-2026-161211",
    "GHSA-h42g-x9f9-rgvr"
  ],
  "title": "Validator has remote code execution in the checker service through request-supplied schemas",
  "summary": "### Impact When the checker runs as a web service — `nu.validator.servlet.Main`, `vnu.war`, or the Docker image — an unauthenticated request can run arbitrary commands on the server, as the user the checker runs as. It can also read any file that user can read. The service’s `schema` and `preset` request parameters took arbitrary schema URLs, `data:` URLs included, and the checker fetched and compiled any schema named that way. A Schematron schema got compiled to XSLT and run by the bundled Saxon 9.1, which has reflexive Java extension functions enabled — so XPath expressions in the schema cou",
  "titleJa": "Validatorは、リクエスト提供のスケマを通してチェッカーサービスでリモートコードを実行する。",
  "summaryJa": "###ImpactチェッカーがWebサービスとして実行されるとき、`nu.validator.servlet.Main`、`vnu.war`、あるいはDockerイメージは、認証されていないリクエストをサーバー上で実行できます。チェッカーは.NET MVCで実行されます。.#######............................................. # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #. # ...  は、. #...ユーザが読み取れる任意のファイルを読める。は、...ファイル。。。. ユーザが読むことができる。............ 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。サービスの `schema` および `preset` 要求パラメータは imgBtrary のスケマ URL を受け取り、`data:` URL は含まれ、チェッカーはそれと名前が付けられたスケマをフェッチしてコンパイルしました。...... サービス'schema` は `preset` リクエストパラメーターの `schema' の が!。。。。。 )。!。!!!。。!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! # は、!!! #!!!!!!!! は、!!!!!!!!!!!!!! は、!!!!!! は。。!!!! は、!!! は、!! は、 は、! は、!! は、 は、!!!!!!!!!!!!!!!!!!!!!!! と!!!!! は、!!!!!!  。!!! 。。 。 。 は、! 。 は、! 。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Java/Kotlin",
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "Maven",
      "name": "nu.validator:validator",
      "vulnerableRange": "<= 26.12.12"
    },
    {
      "ecosystem": "npm",
      "name": "vnu-jar",
      "vulnerableRange": "< 26.12.22",
      "fixedVersion": "26.12.22"
    }
  ],
  "sources": [
    "nvd",
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/validator/validator/security/advisories/GHSA-h42g-x9f9-rgvr",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161211",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-161211"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-h42g-x9f9-rgvr",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-h42g-x9f9-rgvr"
    },
    {
      "kind": "patch",
      "url": "https://github.com/validator/validator/commit/cf8fa88594121556003c3cd852aab6e014b925c1",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/validator/validator/commit/d604c23c94a5430b094d41c2497657cb58ce3671",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/validator/validator/commit/f180e4c48fecf49e4d19f5d87a5f93d16fc4abba",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/validator/validator/releases/tag/26.12.22",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-28T20:30:37Z",
  "updatedAt": "2026-12-28T22:19:27.943Z",
  "firstSeenAt": "2026-12-29T04:33:02.648Z",
  "week": "2026-W53"
}
---

# Validatorは、リクエスト提供のスケマを通してチェッカーサービスでリモートコードを実行する。

- **ID**: CVE\-2026\-161211 / GHSA\-h42g\-x9f9\-rgvr
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: Java/Kotlin, JavaScript/TypeScript
- **パッケージ**: Maven/nu\.validator\:validator &lt;\= 26\.12\.12, npm/vnu\-jar &lt; 26\.12\.22 → 26\.12\.22
- **公開**: 2026-12-28

## 概要（機械翻訳）

\#\#\#ImpactチェッカーがWebサービスとして実行されるとき、\`nu\.validator\.servlet\.Main\`、\`vnu\.war\`、あるいはDockerイメージは、認証されていないリクエストをサーバー上で実行できます。チェッカーは\.NET MVCで実行されます。\.\#\#\#\#\#\#\#\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \#\. \# \.\.\.  は、\. \#\.\.\.ユーザが読み取れる任意のファイルを読める。は、\.\.\.ファイル。。。\. ユーザが読むことができる。\.\.\.\.\.\.\.\.\.\.\.\. 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。サービスの \`schema\` および \`preset\` 要求パラメータは imgBtrary のスケマ URL を受け取り、\`data\:\` URL は含まれ、チェッカーはそれと名前が付けられたスケマをフェッチしてコンパイルしました。\.\.\.\.\.\. サービス'schema\` は \`preset\` リクエストパラメーターの \`schema' の が\!。。。。。 \)。\!。\!\!\!。。\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\! \# は、\!\!\! \#\!\!\!\!\!\!\!\! は、\!\!\!\!\!\!\!\!\!\!\!\!\!\! は、\!\!\!\!\!\! は。。\!\!\!\! は、\!\!\! は、\!\! は、 は、\! は、\!\! は、 は、\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\! と\!\!\!\!\! は、\!\!\!\!\!\!  。\!\!\! 。。 。 。 は、\! 。 は、\! 。。

## 原文

\#\#\# Impact When the checker runs as a web service — \`nu\.validator\.servlet\.Main\`, \`vnu\.war\`, or the Docker image — an unauthenticated request can run arbitrary commands on the server, as the user the checker runs as\. It can also read any file that user can read\. The service’s \`schema\` and \`preset\` request parameters took arbitrary schema URLs, \`data\:\` URLs included, and the checker fetched and compiled any schema named that way\. A Schematron schema got compiled to XSLT and run by the bundled Saxon 9\.1, which has reflexive Java extension functions enabled — so XPath expressions in the schema cou

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/validator/validator/security/advisories/GHSA-h42g-x9f9-rgvr>)
- [NVD CVE\-2026\-161211](<https://nvd.nist.gov/vuln/detail/CVE-2026-161211>)
- [GitHub Advisory GHSA\-h42g\-x9f9\-rgvr](<https://github.com/advisories/GHSA-h42g-x9f9-rgvr>)
- [修正 \(github\.com\)](<https://github.com/validator/validator/commit/cf8fa88594121556003c3cd852aab6e014b925c1>)
- [修正 \(github\.com\)](<https://github.com/validator/validator/commit/d604c23c94a5430b094d41c2497657cb58ce3671>)
- [修正 \(github\.com\)](<https://github.com/validator/validator/commit/f180e4c48fecf49e4d19f5d87a5f93d16fc4abba>)
- [github\.com](<https://github.com/validator/validator/releases/tag/26.12.22>)
