---
{
  "uuid": "6f45c4d2-6ece-4d8c-81ad-7fcf7ed1a9d5",
  "ids": [
    "CVE-2026-58896"
  ],
  "title": "In multiprecision_fast_mod_P256 of p_256_multprecision.cc, there is a possible permission bypass due to a logic error in the code.",
  "summary": "In multiprecision_fast_mod_P256 of p_256_multprecision.cc, there is a possible permission bypass due to a logic error in the code. This could lead to remote escalation of privilege with no additional execution privileges needed. User interaction is not needed for exploitation.",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [
    "Android"
  ],
  "languages": [],
  "products": [
    "google android"
  ],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://source.android.com/docs/security/bulletin/android-17-qpr2",
      "host": "source.android.com",
      "label": "ベンダー発表 (source.android.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-58896",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-58896"
    }
  ],
  "publishedAt": "2026-12-01T20:19:09.250Z",
  "updatedAt": "2026-12-03T14:51:00.113Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49",
  "titleJa": "p_256_multprecision.cc の multiprecision_fast_mod_P256 では、コードに論理エラーがあるため、許可バイパスが可能となる。",
  "summaryJa": "p_256_multprecision.cc の multiprecision_fast_mod_P256 では、コードに論理エラーがあるため、許可バイパスが可能となる。これにより、追加の実行権限が不要になるように、プライバシをリモートでエスカレーションすることが可能になる。)。探索にはユーザのインタラクションは必要ない。は不要。)は、対話。利用者は、利用に際し、利用に当たらない。"
}
---

# p\_256\_multprecision\.cc の multiprecision\_fast\_mod\_P256 では、コードに論理エラーがあるため、許可バイパスが可能となる。

- **ID**: CVE\-2026\-58896
- **危険度**: Critical（緊急） (CVSS 9.8)
- **OS**: Android
- **公開**: 2026-12-01

## 概要（機械翻訳）

p\_256\_multprecision\.cc の multiprecision\_fast\_mod\_P256 では、コードに論理エラーがあるため、許可バイパスが可能となる。これにより、追加の実行権限が不要になるように、プライバシをリモートでエスカレーションすることが可能になる。\)。探索にはユーザのインタラクションは必要ない。は不要。\)は、対話。利用者は、利用に際し、利用に当たらない。

## 原文

In multiprecision\_fast\_mod\_P256 of p\_256\_multprecision\.cc, there is a possible permission bypass due to a logic error in the code\. This could lead to remote escalation of privilege with no additional execution privileges needed\. User interaction is not needed for exploitation\.

## リンク

- [ベンダー発表 \(source\.android\.com\)](<https://source.android.com/docs/security/bulletin/android-17-qpr2>)
- [NVD CVE\-2026\-58896](<https://nvd.nist.gov/vuln/detail/CVE-2026-58896>)
