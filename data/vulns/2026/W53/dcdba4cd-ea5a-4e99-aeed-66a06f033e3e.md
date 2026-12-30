---
{
  "uuid": "dcdba4cd-ea5a-4e99-aeed-66a06f033e3e",
  "ids": [
    "CVE-2026-161211",
    "GHSA-h42g-x9f9-rgvr"
  ],
  "title": "Validator Nu.Validator Improper Control of Generation of Code Vulnerability",
  "summary": "The Nu Html Checker (vnu) checks HTML, CSS, and SVG documents for conformance. Prior to 26.12.22, web-service deployments using nu.validator.servlet.Main, vnu.war, or the Docker image accepted untrusted schema locations through the schema and preset request parameters. The checker fetched and compiled the referenced schemas. When processing Schematron schemas with bundled Saxon 9.1, an unauthenticated remote attacker could execute commands with the checker service account’s privileges or disclose local files readable by that account. The nu.validator:validator Maven artifact with its declared Saxon-HE dependency blocks command execution through Java extensions but remains affected by local-file disclosure. Standalone command-line use is not affected when only a trusted operator selects schemas, but services that pass untrusted schema locations to the command-line checker or SimpleDocumentValidator are affected. This issue is fixed in version 26.12.22.",
  "titleJa": "Validatorは、リクエスト提供のスケマを通してチェッカーサービスでリモートコードを実行する。",
  "summaryJa": "###ImpactチェッカーがWebサービスとして実行されるとき、`nu.validator.servlet.Main`、`vnu.war`、あるいはDockerイメージは、認証されていないリクエストをサーバー上で実行できます。チェッカーは.NET MVCで実行されます。.#######............................................. # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #. # ...  は、. #...ユーザが読み取れる任意のファイルを読める。は、...ファイル。。。. ユーザが読むことができる。............ 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。サービスの `schema` および `preset` 要求パラメータは imgBtrary のスケマ URL を受け取り、`data:` URL は含まれ、チェッカーはそれと名前が付けられたスケマをフェッチしてコンパイルしました。...... サービス'schema` は `preset` リクエストパラメーターの `schema' の が!。。。。。 )。!。!!!。。!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! # は、!!! #!!!!!!!! は、!!!!!!!!!!!!!! は、!!!!!! は。。!!!! は、!!! は、!! は、 は、! は、!! は、 は、!!!!!!!!!!!!!!!!!!!!!!! と!!!!! は、!!!!!!  。!!! 。。 。 。 は、! 。 は、! 。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Java/Kotlin"
  ],
  "products": [
    "validator the nu html checker"
  ],
  "packages": [],
  "kev": {
    "dateAdded": "2026-12-29",
    "dueDate": "2027-01-01",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines.",
    "ransomware": false
  },
  "sources": [
    "nvd",
    "ghsa",
    "kev"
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
    },
    {
      "kind": "reference",
      "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-161211",
      "host": "www.cisa.gov",
      "label": "www.cisa.gov"
    }
  ],
  "publishedAt": "2026-12-28T20:30:37Z",
  "updatedAt": "2026-12-29T20:06:23.090Z",
  "firstSeenAt": "2026-12-29T04:33:02.648Z",
  "week": "2026-W53"
}
---

# Validatorは、リクエスト提供のスケマを通してチェッカーサービスでリモートコードを実行する。

- **ID**: CVE\-2026\-161211 / GHSA\-h42g\-x9f9\-rgvr
- **危険度**: Critical（緊急） (CVSS 9.8) / 🔥 悪用確認 (CISA KEV)
- **言語**: Java/Kotlin
- **公開**: 2026-12-28

## 概要（機械翻訳）

\#\#\#ImpactチェッカーがWebサービスとして実行されるとき、\`nu\.validator\.servlet\.Main\`、\`vnu\.war\`、あるいはDockerイメージは、認証されていないリクエストをサーバー上で実行できます。チェッカーは\.NET MVCで実行されます。\.\#\#\#\#\#\#\#\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \#\. \# \.\.\.  は、\. \#\.\.\.ユーザが読み取れる任意のファイルを読める。は、\.\.\.ファイル。。。\. ユーザが読むことができる。\.\.\.\.\.\.\.\.\.\.\.\. 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。サービスの \`schema\` および \`preset\` 要求パラメータは imgBtrary のスケマ URL を受け取り、\`data\:\` URL は含まれ、チェッカーはそれと名前が付けられたスケマをフェッチしてコンパイルしました。\.\.\.\.\.\. サービス'schema\` は \`preset\` リクエストパラメーターの \`schema' の が\!。。。。。 \)。\!。\!\!\!。。\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\! \# は、\!\!\! \#\!\!\!\!\!\!\!\! は、\!\!\!\!\!\!\!\!\!\!\!\!\!\! は、\!\!\!\!\!\! は。。\!\!\!\! は、\!\!\! は、\!\! は、 は、\! は、\!\! は、 は、\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\!\! と\!\!\!\!\! は、\!\!\!\!\!\!  。\!\!\! 。。 。 。 は、\! 。 は、\! 。。

## 原文

The Nu Html Checker \(vnu\) checks HTML, CSS, and SVG documents for conformance\. Prior to 26\.12\.22, web\-service deployments using nu\.validator\.servlet\.Main, vnu\.war, or the Docker image accepted untrusted schema locations through the schema and preset request parameters\. The checker fetched and compiled the referenced schemas\. When processing Schematron schemas with bundled Saxon 9\.1, an unauthenticated remote attacker could execute commands with the checker service account’s privileges or disclose local files readable by that account\. The nu\.validator\:validator Maven artifact with its declared Saxon\-HE dependency blocks command execution through Java extensions but remains affected by local\-file disclosure\. Standalone command\-line use is not affected when only a trusted operator selects schemas, but services that pass untrusted schema locations to the command\-line checker or SimpleDocumentValidator are affected\. This issue is fixed in version 26\.12\.22\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/validator/validator/security/advisories/GHSA-h42g-x9f9-rgvr>)
- [NVD CVE\-2026\-161211](<https://nvd.nist.gov/vuln/detail/CVE-2026-161211>)
- [GitHub Advisory GHSA\-h42g\-x9f9\-rgvr](<https://github.com/advisories/GHSA-h42g-x9f9-rgvr>)
- [修正 \(github\.com\)](<https://github.com/validator/validator/commit/cf8fa88594121556003c3cd852aab6e014b925c1>)
- [修正 \(github\.com\)](<https://github.com/validator/validator/commit/d604c23c94a5430b094d41c2497657cb58ce3671>)
- [修正 \(github\.com\)](<https://github.com/validator/validator/commit/f180e4c48fecf49e4d19f5d87a5f93d16fc4abba>)
- [github\.com](<https://github.com/validator/validator/releases/tag/26.12.22>)
- [www\.cisa\.gov](<https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-161211>)
