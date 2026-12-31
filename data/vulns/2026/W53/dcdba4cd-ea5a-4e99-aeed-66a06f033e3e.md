---
{
  "uuid": "dcdba4cd-ea5a-4e99-aeed-66a06f033e3e",
  "ids": [
    "CVE-2026-161211",
    "GHSA-h42g-x9f9-rgvr"
  ],
  "title": "Validator has remote code execution in the checker service through request-supplied schemas",
  "summary": "### Impact When the checker runs as a web service — `nu.validator.servlet.Main`, `vnu.war`, or the Docker image — an unauthenticated request can run arbitrary commands on the server, as the user the checker runs as. It can also read any file that user can read. The service’s `schema` and `preset` request parameters took arbitrary schema URLs, `data:` URLs included, and the checker fetched and compiled any schema named that way. A Schematron schema got compiled to XSLT and run by the bundled Saxon 9.1, which has reflexive Java extension functions enabled — so XPath expressions in the schema cou",
  "titleJa": "The Nu Html Checker (vnu)のThe Nu Html Checkerにおける複数の脆弱性",
  "summaryJa": "Nu Html Checker（vnu）は、HTML、CSS、およびSVGドキュメントの適合性をチェックします。26.12.22以前のバージョンでは、nu.validator.servlet.Main、vnu.war、またはDockerイメージを使用したウェブサービスの展開において、schemaおよびpresetリクエストパラメータを通じて信頼されていないスキーマの位置を受け入れていました。チェッカーは参照されたスキーマを取得してコンパイルしていました。バンドルされたSaxon 9.1を用いたSchematronスキーマの処理時に、認証されていないリモートの攻撃者がチェッカーサービスアカウントの権限でコマンドを実行したり、そのアカウントが読み取り可能なローカルファイルを開示させる可能性がありました。nu.validator:validator Mavenアーティファクトは宣言されたSaxon-HE依存関係を通じてJava拡張によるコマンド実行をブロックしますが、ローカルファイルの開示に関しては影響を受けたままです。信頼できるオペレーターのみがスキーマを選択するスタンドアロンのコマンドライン使用では影響がありませんが、信頼されていないスキーマの位置をコマンドラインチェッカーやSimpleDocumentValidatorに渡すサービスは影響を受けます。この問題はバージョン26.12.22で修正されました。",
  "translation": "jvn",
  "jvnId": "JVNDB-2026-050007",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Java/Kotlin",
    "JavaScript/TypeScript"
  ],
  "products": [
    "validator the nu html checker"
  ],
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
  "kev": {
    "dateAdded": "2026-12-29",
    "dueDate": "2027-01-01",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines.",
    "ransomware": false
  },
  "sources": [
    "nvd",
    "ghsa",
    "kev",
    "jvn"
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
      "kind": "detail",
      "url": "https://jvndb.jvn.jp/ja/contents/2026/JVNDB-2026-050007.html",
      "host": "jvndb.jvn.jp",
      "label": "JVN iPedia JVNDB-2026-050007"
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
  "updatedAt": "2026-12-30T15:54:35Z",
  "firstSeenAt": "2026-12-29T04:33:02.648Z",
  "week": "2026-W53"
}
---

# The Nu Html Checker \(vnu\)のThe Nu Html Checkerにおける複数の脆弱性

- **ID**: CVE\-2026\-161211 / GHSA\-h42g\-x9f9\-rgvr
- **危険度**: Critical（緊急） (CVSS 9.8) / 🔥 悪用確認 (CISA KEV)
- **言語**: Java/Kotlin, JavaScript/TypeScript
- **パッケージ**: Maven/nu\.validator\:validator &lt;\= 26\.12\.12, npm/vnu\-jar &lt; 26\.12\.22 → 26\.12\.22
- **公開**: 2026-12-28

## 概要（JVN iPedia）

Nu Html Checker（vnu）は、HTML、CSS、およびSVGドキュメントの適合性をチェックします。26\.12\.22以前のバージョンでは、nu\.validator\.servlet\.Main、vnu\.war、またはDockerイメージを使用したウェブサービスの展開において、schemaおよびpresetリクエストパラメータを通じて信頼されていないスキーマの位置を受け入れていました。チェッカーは参照されたスキーマを取得してコンパイルしていました。バンドルされたSaxon 9\.1を用いたSchematronスキーマの処理時に、認証されていないリモートの攻撃者がチェッカーサービスアカウントの権限でコマンドを実行したり、そのアカウントが読み取り可能なローカルファイルを開示させる可能性がありました。nu\.validator\:validator Mavenアーティファクトは宣言されたSaxon\-HE依存関係を通じてJava拡張によるコマンド実行をブロックしますが、ローカルファイルの開示に関しては影響を受けたままです。信頼できるオペレーターのみがスキーマを選択するスタンドアロンのコマンドライン使用では影響がありませんが、信頼されていないスキーマの位置をコマンドラインチェッカーやSimpleDocumentValidatorに渡すサービスは影響を受けます。この問題はバージョン26\.12\.22で修正されました。

## 原文

\#\#\# Impact When the checker runs as a web service — \`nu\.validator\.servlet\.Main\`, \`vnu\.war\`, or the Docker image — an unauthenticated request can run arbitrary commands on the server, as the user the checker runs as\. It can also read any file that user can read\. The service’s \`schema\` and \`preset\` request parameters took arbitrary schema URLs, \`data\:\` URLs included, and the checker fetched and compiled any schema named that way\. A Schematron schema got compiled to XSLT and run by the bundled Saxon 9\.1, which has reflexive Java extension functions enabled — so XPath expressions in the schema cou

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/validator/validator/security/advisories/GHSA-h42g-x9f9-rgvr>)
- [NVD CVE\-2026\-161211](<https://nvd.nist.gov/vuln/detail/CVE-2026-161211>)
- [GitHub Advisory GHSA\-h42g\-x9f9\-rgvr](<https://github.com/advisories/GHSA-h42g-x9f9-rgvr>)
- [JVN iPedia JVNDB\-2026\-050007](<https://jvndb.jvn.jp/ja/contents/2026/JVNDB-2026-050007.html>)
- [修正 \(github\.com\)](<https://github.com/validator/validator/commit/cf8fa88594121556003c3cd852aab6e014b925c1>)
- [修正 \(github\.com\)](<https://github.com/validator/validator/commit/d604c23c94a5430b094d41c2497657cb58ce3671>)
- [修正 \(github\.com\)](<https://github.com/validator/validator/commit/f180e4c48fecf49e4d19f5d87a5f93d16fc4abba>)
- [github\.com](<https://github.com/validator/validator/releases/tag/26.12.22>)
- [www\.cisa\.gov](<https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-161211>)
