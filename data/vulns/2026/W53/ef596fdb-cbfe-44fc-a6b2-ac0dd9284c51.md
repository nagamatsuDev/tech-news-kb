---
{
  "uuid": "ef596fdb-cbfe-44fc-a6b2-ac0dd9284c51",
  "ids": [
    "CVE-2023-54432"
  ],
  "title": "PGYER CodeFever before commit 21078db contains an authentication bypass vulnerability that allows unauthenticated attackers to reset acco...",
  "summary": "PGYER CodeFever before commit 21078db contains an authentication bypass vulnerability that allows unauthenticated attackers to reset account passwords by predicting TOTP-based reset codes derived from a default salt. Attackers can compute a valid code offline from an account e-mail such as root@codefever.cn and submit it to resetPassword() to take over administrator accounts.",
  "titleJa": "PGYER CodeFever before commit 21078dbには、認証されていない攻撃者がアコーデーションをリセットできる認証バイパス脆弱性が含まれています。",
  "summaryJa": "PGYER CodeFever before commit 21078dbには認証バイパス脆弱性があり、未認証の攻撃者はデフォルトソルトから派生したTOTPベースのリセットコードを予測することでアカウントパスワードをリセットできる。は、未承認の攻撃者によって実行される。は、未承認の攻撃者によって実行される。攻撃者は、root@codefever.cn のようなアカウントメールから有効なコードのオフラインを計算し、resetPassword() に送信して管理者アカウントを引き継ぐことができる。攻撃者は、そのアカウントを攻撃者から盗むことができる。攻撃者から攻撃者へと送信される。は、攻撃者へと送信される。",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2023-54432",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2023-54432"
    },
    {
      "kind": "patch",
      "url": "https://github.com/PGYER/codefever/commit/21078db3eb0a32c872ebd1c4149b526595779733",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/PGYER/codefever/pull/240",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/PGYER/codefever/blob/5045eab84cfc4bf7565ed9f8b80d940fb46c2a9a/Dockerfile#L54-L57",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/PGYER/codefever/blob/5045eab84cfc4bf7565ed9f8b80d940fb46c2a9a/application/controllers/user.php#L240-L268",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/PGYER/codefever/blob/5045eab84cfc4bf7565ed9f8b80d940fb46c2a9a/application/libraries/service/Utility/TOTP.php#L7-L21",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/PGYER/codefever/blob/5045eab84cfc4bf7565ed9f8b80d940fb46c2a9a/env.template.yaml#L27-L29",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/PGYER/codefever/issues/135",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-30T00:19:13.773Z",
  "updatedAt": "2026-12-30T17:18:06.740Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# PGYER CodeFever before commit 21078dbには、認証されていない攻撃者がアコーデーションをリセットできる認証バイパス脆弱性が含まれています。

- **ID**: CVE\-2023\-54432
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-30

## 概要（機械翻訳）

PGYER CodeFever before commit 21078dbには認証バイパス脆弱性があり、未認証の攻撃者はデフォルトソルトから派生したTOTPベースのリセットコードを予測することでアカウントパスワードをリセットできる。は、未承認の攻撃者によって実行される。は、未承認の攻撃者によって実行される。攻撃者は、root@codefever\.cn のようなアカウントメールから有効なコードのオフラインを計算し、resetPassword\(\) に送信して管理者アカウントを引き継ぐことができる。攻撃者は、そのアカウントを攻撃者から盗むことができる。攻撃者から攻撃者へと送信される。は、攻撃者へと送信される。

## 原文

PGYER CodeFever before commit 21078db contains an authentication bypass vulnerability that allows unauthenticated attackers to reset account passwords by predicting TOTP\-based reset codes derived from a default salt\. Attackers can compute a valid code offline from an account e\-mail such as root@codefever\.cn and submit it to resetPassword\(\) to take over administrator accounts\.

## リンク

- [NVD CVE\-2023\-54432](<https://nvd.nist.gov/vuln/detail/CVE-2023-54432>)
- [修正 \(github\.com\)](<https://github.com/PGYER/codefever/commit/21078db3eb0a32c872ebd1c4149b526595779733>)
- [修正 \(github\.com\)](<https://github.com/PGYER/codefever/pull/240>)
- [github\.com](<https://github.com/PGYER/codefever/blob/5045eab84cfc4bf7565ed9f8b80d940fb46c2a9a/Dockerfile#L54-L57>)
- [github\.com](<https://github.com/PGYER/codefever/blob/5045eab84cfc4bf7565ed9f8b80d940fb46c2a9a/application/controllers/user.php#L240-L268>)
- [github\.com](<https://github.com/PGYER/codefever/blob/5045eab84cfc4bf7565ed9f8b80d940fb46c2a9a/application/libraries/service/Utility/TOTP.php#L7-L21>)
- [github\.com](<https://github.com/PGYER/codefever/blob/5045eab84cfc4bf7565ed9f8b80d940fb46c2a9a/env.template.yaml#L27-L29>)
- [github\.com](<https://github.com/PGYER/codefever/issues/135>)
