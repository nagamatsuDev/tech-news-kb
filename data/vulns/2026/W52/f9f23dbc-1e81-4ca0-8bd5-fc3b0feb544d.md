---
{
  "uuid": "f9f23dbc-1e81-4ca0-8bd5-fc3b0feb544d",
  "ids": [
    "CVE-2026-146782"
  ],
  "title": "Improper neutralization of CRLF sequences ('CRLF injection') vulnerability in Apache Beam Java SDK ElasticsearchIO (org.apache.beam:beam-...",
  "summary": "Improper neutralization of CRLF sequences ('CRLF injection') vulnerability in Apache Beam Java SDK ElasticsearchIO (org.apache.beam:beam-sdks-java-io-elasticsearch).\n\n\nThis issue affects Apache Beam Java SDK ElasticsearchIO: from 0.5.0 before 2.79.0.\n\n\nIn affected versions, `ElasticsearchIO.write()` and `ElasticsearchIO.docToBulk()` interpolate input elements directly into Elasticsearch newline-delimited `_bulk` API requests and JSON action wrappers without validating that each element is a single JSON object or neutralizing raw line breaks. In pipelines that forward untrusted, unvalidated strings (for example, from messaging queues or external inputs) and without compact JSON re-serialization or line splitting to `ElasticsearchIO`, an attacker who controls input elements can inject arbitrary `_bulk` actions (such as cross-index `delete`, `index`, or `update` requests, including inline Painless scripts if enabled on the cluster) or break out of JSON wrappers on partial-update and scripted-upsert paths, within the permissions of the Elasticsearch credentials configured for the pipeline.\n\n\nThis vulnerability affects only the write transforms (`ElasticsearchIO.write()` and `ElasticsearchIO.docToBulk()`) in the Java SDK ElasticsearchIO connector artifact (`org.apache.beam:beam-sdks-java-io-elasticsearch`). Pipelines that only use `ElasticsearchIO.read()` are not affected. Apache Beam pipelines and deployments that do not use `org.apache.beam:beam-sdks-java-io-elasticsearch` — including other Beam Java SDK modules and I/O connectors, as well as the other SDKs — are not affected.\n\n\nUsers are recommended to upgrade `org.apache.beam:beam-sdks-java-io-elasticsearch` to Apache Beam version 2.79.0, which validates every input element as a single JSON object with no trailing tokens, compacts valid multi-line JSON objects onto a single line, and adds `ErrorHandler` support via `withErrorHandler(...)`.\n\n\nMitigation:\n\n\nUpgrade `org.apache.beam:beam-sdks-java-io-elasticsearch` to version 2.79.0 or later.\n\n\nIf an immediate upgrade is not possible, validate and serialize each input element as a compact (single-line) RFC 8259 JSON object with no trailing tokens before passing it to `ElasticsearchIO.write()` or `ElasticsearchIO.docToBulk()`, and restrict the Elasticsearch credentials used by the pipeline to least-privilege index permissions.",
  "titleJa": "Apache Beam Java SDK ElasticsearchIO (org.apache.beam:beam-...) におけるCRLFシーケンス('CRLFインジェクション')の不適切な中性化",
  "summaryJa": "Apache Beam Java SDK ElasticsearchIO (org.apache.beam:beam-sdks-java-io-elasticsearch) におけるCRLFシーケンス('CRLFインジェクション')の不適切な中立化。。。................. # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # * # ( ( # ( ( ( # ( ( $この問題は Apache Beam Java SDK ElasticsearchIO に影響する。2.5.0 以前の 2.0 以降である。79.0 以降。................................................................................ # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # & # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # \\\\ \\\\ \\\\ #。。。。。 はApache #。は、Apache 影響を受けるバージョンでは、 `ElasticsearchIO.write()` および `ElasticsearchIO.docToBulk()` は入力要素を直接 Elasticsearch newline-delimited `_bulk` API リクエストおよび JSON アクションラッパーに補間します。それぞれの要素が単一の JSON オブジェクトであるか、生の改行を中和するかは検証しません。'ElasticsearchIO.write()' は、入力要素を直接補間します。。 )。 ''''は、要素は、要素は、1つの JSON オブジェクトが1 つの つの つの 要素が 要素が、 行を n 行を n に n に n に n に して、 n に n に n が n に n して、それぞれ n が n に n が n n に が に n が n に n に n に される が n に される。。。。は、それぞれ は、それぞれ n が n が n に に に n に に が される。。。。は、入力される は、それぞれ、それぞれ、それぞれ、それぞれ、それぞれ、それぞれ、それぞれが が が が に n に される。が に に n される。が される。される。が、それぞれ です。です。。。。。。。。。。。。。。。。 は、入力される は、入力される は、入力は、それぞれ、それぞれ、入力される は、それぞれ、入力される は、 は、それぞれ、入力される。。。。は、 は、それぞれ、この 。は、それぞれ、この は、   この 。。 。 。。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Java/Kotlin"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-146782",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-146782"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread.html/q8r567b457jwpokdv58fmf1jwj1lwnmo",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-23T21:18:40.303Z",
  "updatedAt": "2026-12-29T19:25:32.227Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W52"
}
---

# Apache Beam Java SDK ElasticsearchIO \(org\.apache\.beam\:beam\-\.\.\.\) におけるCRLFシーケンス\('CRLFインジェクション'\)の不適切な中性化

- **ID**: CVE\-2026\-146782
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: Java/Kotlin
- **公開**: 2026-12-23

## 概要（機械翻訳）

Apache Beam Java SDK ElasticsearchIO \(org\.apache\.beam\:beam\-sdks\-java\-io\-elasticsearch\) におけるCRLFシーケンス\('CRLFインジェクション'\)の不適切な中立化。。。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \* \# \( \( \# \( \( \( \# \( \( \$この問題は Apache Beam Java SDK ElasticsearchIO に影響する。2\.5\.0 以前の 2\.0 以降である。79\.0 以降。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# &amp; \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \\\\ \\\\ \\\\ \#。。。。。 はApache \#。は、Apache 影響を受けるバージョンでは、 \`ElasticsearchIO\.write\(\)\` および \`ElasticsearchIO\.docToBulk\(\)\` は入力要素を直接 Elasticsearch newline\-delimited \`\_bulk\` API リクエストおよび JSON アクションラッパーに補間します。それぞれの要素が単一の JSON オブジェクトであるか、生の改行を中和するかは検証しません。'ElasticsearchIO\.write\(\)' は、入力要素を直接補間します。。 \)。 ''''は、要素は、要素は、1つの JSON オブジェクトが1 つの つの つの 要素が 要素が、 行を n 行を n に n に n に n に して、 n に n に n が n に n して、それぞれ n が n に n が n n に が に n が n に n に n に される が n に される。。。。は、それぞれ は、それぞれ n が n が n に に に n に に が される。。。。は、入力される は、それぞれ、それぞれ、それぞれ、それぞれ、それぞれ、それぞれ、それぞれが が が が に n に される。が に に n される。が される。される。が、それぞれ です。です。。。。。。。。。。。。。。。。 は、入力される は、入力される は、入力は、それぞれ、それぞれ、入力される は、それぞれ、入力される は、 は、それぞれ、入力される。。。。は、 は、それぞれ、この 。は、それぞれ、この は、   この 。。 。 。。。

## 原文

Improper neutralization of CRLF sequences \('CRLF injection'\) vulnerability in Apache Beam Java SDK ElasticsearchIO \(org\.apache\.beam\:beam\-sdks\-java\-io\-elasticsearch\)\.
  
This issue affects Apache Beam Java SDK ElasticsearchIO\: from 0\.5\.0 before 2\.79\.0\.
  
In affected versions, \`ElasticsearchIO\.write\(\)\` and \`ElasticsearchIO\.docToBulk\(\)\` interpolate input elements directly into Elasticsearch newline\-delimited \`\_bulk\` API requests and JSON action wrappers without validating that each element is a single JSON object or neutralizing raw line breaks\. In pipelines that forward untrusted, unvalidated strings \(for example, from messaging queues or external inputs\) and without compact JSON re\-serialization or line splitting to \`ElasticsearchIO\`, an attacker who controls input elements can inject arbitrary \`\_bulk\` actions \(such as cross\-index \`delete\`, \`index\`, or \`update\` requests, including inline Painless scripts if enabled on the cluster\) or break out of JSON wrappers on partial\-update and scripted\-upsert paths, within the permissions of the Elasticsearch credentials configured for the pipeline\.
  
This vulnerability affects only the write transforms \(\`ElasticsearchIO\.write\(\)\` and \`ElasticsearchIO\.docToBulk\(\)\`\) in the Java SDK ElasticsearchIO connector artifact \(\`org\.apache\.beam\:beam\-sdks\-java\-io\-elasticsearch\`\)\. Pipelines that only use \`ElasticsearchIO\.read\(\)\` are not affected\. Apache Beam pipelines and deployments that do not use \`org\.apache\.beam\:beam\-sdks\-java\-io\-elasticsearch\` — including other Beam Java SDK modules and I/O connectors, as well as the other SDKs — are not affected\.
  
Users are recommended to upgrade \`org\.apache\.beam\:beam\-sdks\-java\-io\-elasticsearch\` to Apache Beam version 2\.79\.0, which validates every input element as a single JSON object with no trailing tokens, compacts valid multi\-line JSON objects onto a single line, and adds \`ErrorHandler\` support via \`withErrorHandler\(\.\.\.\)\`\.
  
Mitigation\:
  
Upgrade \`org\.apache\.beam\:beam\-sdks\-java\-io\-elasticsearch\` to version 2\.79\.0 or later\.
  
If an immediate upgrade is not possible, validate and serialize each input element as a compact \(single\-line\) RFC 8259 JSON object with no trailing tokens before passing it to \`ElasticsearchIO\.write\(\)\` or \`ElasticsearchIO\.docToBulk\(\)\`, and restrict the Elasticsearch credentials used by the pipeline to least\-privilege index permissions\.

## リンク

- [NVD CVE\-2026\-146782](<https://nvd.nist.gov/vuln/detail/CVE-2026-146782>)
- [lists\.apache\.org](<https://lists.apache.org/thread.html/q8r567b457jwpokdv58fmf1jwj1lwnmo>)
