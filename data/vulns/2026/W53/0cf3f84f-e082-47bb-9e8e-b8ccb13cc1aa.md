---
{
  "uuid": "0cf3f84f-e082-47bb-9e8e-b8ccb13cc1aa",
  "ids": [
    "CVE-2026-163680"
  ],
  "title": "Blood before 0.0.27 contains an incorrect authorization vulnerability in @deriver capability ceiling enforcement that ignores non-stdlib ...",
  "summary": "Blood before 0.0.27 contains an incorrect authorization vulnerability in @deriver capability ceiling enforcement that ignores non-stdlib packages in the deriver's transitive execution cone. Attackers publishing a dependency declared with caps: [] can route derived code through @inline spliced helpers, constants, or generated helpers to exercise the consuming package's capabilities.",
  "titleJa": "0.0.27以前の血液は、非stdlibを無視するHde川機能強制力に誤った承認脆弱性が含まれている。",
  "summaryJa": "0.0.27以前の血液は、川のトランジティブ実行コーンの非stdlibパッケージを無視するHde川機能強制力の不正な承認脆弱性を含んでいる。。) JInline のスプリックヘルパー、定数、または生成されたヘルパーを通じて派生コードをルーティングし、消耗パッケージの機能を実行することができる。....",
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
      "kind": "vendor",
      "url": "https://github.com/anomalyco/blood/security/advisories/GHSA-cjp6-mwgm-9966",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-163680",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-163680"
    },
    {
      "kind": "patch",
      "url": "https://github.com/anomalyco/blood/commit/45fb9a6557ec50efeb25b4063a2ea32053ff37cf",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/anomalyco/blood/blob/v0.0.26/compiler/query/stage/body/provides.blood#L571-L658",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/anomalyco/blood/releases/tag/v0.0.27",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/blood-before-0.0.27-capability-bypass-via-transitive-deriver-helpers",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-31T22:19:17.400Z",
  "updatedAt": "2026-12-31T22:19:17.400Z",
  "firstSeenAt": "2027-01-01T03:30:40.017Z",
  "week": "2026-W53"
}
---

# 0\.0\.27以前の血液は、非stdlibを無視するHde川機能強制力に誤った承認脆弱性が含まれている。

- **ID**: CVE\-2026\-163680
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-31

## 概要（機械翻訳）

0\.0\.27以前の血液は、川のトランジティブ実行コーンの非stdlibパッケージを無視するHde川機能強制力の不正な承認脆弱性を含んでいる。。\) JInline のスプリックヘルパー、定数、または生成されたヘルパーを通じて派生コードをルーティングし、消耗パッケージの機能を実行することができる。\.\.\.\.

## 原文

Blood before 0\.0\.27 contains an incorrect authorization vulnerability in @deriver capability ceiling enforcement that ignores non\-stdlib packages in the deriver's transitive execution cone\. Attackers publishing a dependency declared with caps\: \[\] can route derived code through @inline spliced helpers, constants, or generated helpers to exercise the consuming package's capabilities\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/anomalyco/blood/security/advisories/GHSA-cjp6-mwgm-9966>)
- [NVD CVE\-2026\-163680](<https://nvd.nist.gov/vuln/detail/CVE-2026-163680>)
- [修正 \(github\.com\)](<https://github.com/anomalyco/blood/commit/45fb9a6557ec50efeb25b4063a2ea32053ff37cf>)
- [github\.com](<https://github.com/anomalyco/blood/blob/v0.0.26/compiler/query/stage/body/provides.blood#L571-L658>)
- [github\.com](<https://github.com/anomalyco/blood/releases/tag/v0.0.27>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/blood-before-0.0.27-capability-bypass-via-transitive-deriver-helpers>)
