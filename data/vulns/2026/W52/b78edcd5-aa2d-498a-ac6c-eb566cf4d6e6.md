---
{
  "uuid": "b78edcd5-aa2d-498a-ac6c-eb566cf4d6e6",
  "ids": [
    "CVE-2026-159126"
  ],
  "title": "Improper neutralization of internal special elements vulnerability in Apache Commons Lang.",
  "summary": "Improper neutralization of internal special elements vulnerability in Apache Commons Lang. An attacker that could influence the exception message of an exception formatted with ExceptionUtils.getRootCauseStackTrace could trick it into showing invalid frames and dropping valid frames.\n\n\n\nThis issue affects Apache Commons Lang: before 3.22.0.\n\n\n\nUsers are recommended to upgrade to version 3.22.0 or later, which fix the issue.",
  "titleJa": "Apache Common Langの内部特殊要素脆弱性の不適切中和。",
  "summaryJa": "Apache Common Langの内部特殊要素脆弱性の不適切な中性化。。。。。。。。。。。ExceptionUtils.getRootCauseStackTraceでフォーマットされた例外の例外メッセージに影響を与える可能性のある攻撃者は、無効なフレームを表示して有効なフレームをドロップする。この問題はApache Commons Langに影響する。以前の 3.22.0。。 )",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159126",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-159126"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread/624yzrfl6osm4fy6sqbvl5d4q00vchw3",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-24T14:19:35.763Z",
  "updatedAt": "2026-12-30T15:18:10.210Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W52"
}
---

# Apache Common Langの内部特殊要素脆弱性の不適切中和。

- **ID**: CVE\-2026\-159126
- **危険度**: Critical（緊急） (CVSS 9.1)
- **公開**: 2026-12-24

## 概要（機械翻訳）

Apache Common Langの内部特殊要素脆弱性の不適切な中性化。。。。。。。。。。。ExceptionUtils\.getRootCauseStackTraceでフォーマットされた例外の例外メッセージに影響を与える可能性のある攻撃者は、無効なフレームを表示して有効なフレームをドロップする。この問題はApache Commons Langに影響する。以前の 3\.22\.0。。 \)

## 原文

Improper neutralization of internal special elements vulnerability in Apache Commons Lang\. An attacker that could influence the exception message of an exception formatted with ExceptionUtils\.getRootCauseStackTrace could trick it into showing invalid frames and dropping valid frames\.
  
This issue affects Apache Commons Lang\: before 3\.22\.0\.
  
Users are recommended to upgrade to version 3\.22\.0 or later, which fix the issue\.

## リンク

- [NVD CVE\-2026\-159126](<https://nvd.nist.gov/vuln/detail/CVE-2026-159126>)
- [lists\.apache\.org](<https://lists.apache.org/thread/624yzrfl6osm4fy6sqbvl5d4q00vchw3>)
