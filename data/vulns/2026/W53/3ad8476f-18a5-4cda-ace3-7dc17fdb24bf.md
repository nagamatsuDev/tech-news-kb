---
{
  "uuid": "3ad8476f-18a5-4cda-ace3-7dc17fdb24bf",
  "ids": [
    "GHSA-x524-jrqf-vwq6"
  ],
  "title": "Brotli4j has out-of-bounds write in bundled Brotli decoder (CVE-2026-111497)",
  "summary": "### Impact Brotli4j bundles its own native build of the Brotli C library. Every release up to and including 1.23.0 ships a decoder from Brotli 1.0.9, 1.1.0 or 1.2.0. All of them contain CVE-2026-111497, an out-of-bounds write in the decoder. A crafted compressed stream can corrupt memory in the process that decodes it. Upstream rates this as critical and states it can lead to remote code execution. Any code path that decompresses untrusted data is exposed: Decoder, DirectDecompress, BrotliInputStream, BrotliDecoderChannel and DecoderJNI. Typical entry points are HTTP servers and clients that h",
  "titleJa": "Brotli4jはバンドルされたBrotliデコーダで記述されるアウトオブバウンドを持つ(CVE-2026-111497)",
  "summaryJa": "##ImpactBrotliは独自のBrotli Cライブラリのネイティブビルドをバンドルする。##ImpactBrotli 7はBrotli Cライブラリのネイティブビルドをバンドルする。##ImpactBrotli 6は、独自のビルドをバンドルする。##ImpactBrotli 7は、Brotli Cライブラリのネイティブビルドである。1.23.0までの全てのリリースには、Brotli 1.0.9、1.0、あるいは1.0からデコードされたコードが同梱されている。コードが同梱される。は複数あるが、.が複数ある。複数あるが、.は.が、.が.である。それらすべてには、デコードに書き込まれたアウトオブバウンドのCVE-2026-111497が含まれている。。。。",
  "translation": "machine",
  "severity": "critical",
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N",
  "os": [],
  "languages": [
    "Java/Kotlin"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:brotli4j",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    },
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:all",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    },
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:native-linux-x86_64",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    },
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:native-linux-aarch64",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    },
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:native-linux-armv7",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    },
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:native-linux-ppc64le",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    },
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:native-linux-riscv64",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    },
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:native-linux-s390x",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    },
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:native-osx-x86_64",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    },
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:native-osx-aarch64",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    },
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:native-windows-x86_64",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    },
    {
      "ecosystem": "Maven",
      "name": "com.aayushatharva.brotli4j:native-windows-aarch64",
      "vulnerableRange": "<= 1.23.0",
      "fixedVersion": "1.24.0"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/hyperxpro/Brotli4j/security/advisories/GHSA-x524-jrqf-vwq6",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-x524-jrqf-vwq6",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-x524-jrqf-vwq6"
    },
    {
      "kind": "patch",
      "url": "https://github.com/hyperxpro/Brotli4j/pull/273",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/google/brotli/commit/b418fa81",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-111497",
      "host": "nvd.nist.gov",
      "label": "nvd.nist.gov"
    },
    {
      "kind": "reference",
      "url": "https://github.com/google/brotli/releases/tag/v1.2.1",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-29T23:20:38Z",
  "updatedAt": "2026-12-29T23:20:43Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# Brotli4jはバンドルされたBrotliデコーダで記述されるアウトオブバウンドを持つ\(CVE\-2026\-111497\)

- **ID**: GHSA\-x524\-jrqf\-vwq6
- **危険度**: Critical（緊急）
- **言語**: Java/Kotlin
- **パッケージ**: Maven/com\.aayushatharva\.brotli4j\:brotli4j &lt;\= 1\.23\.0 → 1\.24\.0, Maven/com\.aayushatharva\.brotli4j\:all &lt;\= 1\.23\.0 → 1\.24\.0, Maven/com\.aayushatharva\.brotli4j\:native\-linux\-x86\_64 &lt;\= 1\.23\.0 → 1\.24\.0, Maven/com\.aayushatharva\.brotli4j\:native\-linux\-aarch64 &lt;\= 1\.23\.0 → 1\.24\.0, Maven/com\.aayushatharva\.brotli4j\:native\-linux\-armv7 &lt;\= 1\.23\.0 → 1\.24\.0, Maven/com\.aayushatharva\.brotli4j\:native\-linux\-ppc64le &lt;\= 1\.23\.0 → 1\.24\.0, Maven/com\.aayushatharva\.brotli4j\:native\-linux\-riscv64 &lt;\= 1\.23\.0 → 1\.24\.0, Maven/com\.aayushatharva\.brotli4j\:native\-linux\-s390x &lt;\= 1\.23\.0 → 1\.24\.0, Maven/com\.aayushatharva\.brotli4j\:native\-osx\-x86\_64 &lt;\= 1\.23\.0 → 1\.24\.0, Maven/com\.aayushatharva\.brotli4j\:native\-osx\-aarch64 &lt;\= 1\.23\.0 → 1\.24\.0, Maven/com\.aayushatharva\.brotli4j\:native\-windows\-x86\_64 &lt;\= 1\.23\.0 → 1\.24\.0, Maven/com\.aayushatharva\.brotli4j\:native\-windows\-aarch64 &lt;\= 1\.23\.0 → 1\.24\.0
- **公開**: 2026-12-29

## 概要（機械翻訳）

\#\#ImpactBrotliは独自のBrotli Cライブラリのネイティブビルドをバンドルする。\#\#ImpactBrotli 7はBrotli Cライブラリのネイティブビルドをバンドルする。\#\#ImpactBrotli 6は、独自のビルドをバンドルする。\#\#ImpactBrotli 7は、Brotli Cライブラリのネイティブビルドである。1\.23\.0までの全てのリリースには、Brotli 1\.0\.9、1\.0、あるいは1\.0からデコードされたコードが同梱されている。コードが同梱される。は複数あるが、\.が複数ある。複数あるが、\.は\.が、\.が\.である。それらすべてには、デコードに書き込まれたアウトオブバウンドのCVE\-2026\-111497が含まれている。。。。

## 原文

\#\#\# Impact Brotli4j bundles its own native build of the Brotli C library\. Every release up to and including 1\.23\.0 ships a decoder from Brotli 1\.0\.9, 1\.1\.0 or 1\.2\.0\. All of them contain CVE\-2026\-111497, an out\-of\-bounds write in the decoder\. A crafted compressed stream can corrupt memory in the process that decodes it\. Upstream rates this as critical and states it can lead to remote code execution\. Any code path that decompresses untrusted data is exposed\: Decoder, DirectDecompress, BrotliInputStream, BrotliDecoderChannel and DecoderJNI\. Typical entry points are HTTP servers and clients that h

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/hyperxpro/Brotli4j/security/advisories/GHSA-x524-jrqf-vwq6>)
- [GitHub Advisory GHSA\-x524\-jrqf\-vwq6](<https://github.com/advisories/GHSA-x524-jrqf-vwq6>)
- [修正 \(github\.com\)](<https://github.com/hyperxpro/Brotli4j/pull/273>)
- [修正 \(github\.com\)](<https://github.com/google/brotli/commit/b418fa81>)
- [nvd\.nist\.gov](<https://nvd.nist.gov/vuln/detail/CVE-2026-111497>)
- [github\.com](<https://github.com/google/brotli/releases/tag/v1.2.1>)
