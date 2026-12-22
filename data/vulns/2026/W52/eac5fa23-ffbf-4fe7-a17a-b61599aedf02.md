---
{
  "uuid": "eac5fa23-ffbf-4fe7-a17a-b61599aedf02",
  "ids": [
    "CVE-2026-155389"
  ],
  "title": "Fireshare facilitates self-hosted media and link sharing.",
  "summary": "Fireshare facilitates self-hosted media and link sharing. Prior to version 1.7.8, an unauthenticated LDAP Injection in app/server/fireshare/auth.py for the username field, allowing authentication bypass and directory enumeration. This issue has been patched in version 1.7.8.",
  "titleJa": "Fireshareは自己管理メディアとリンク共有を促進する。",
  "summaryJa": "Fireshareは自己管理メディアとリンク共有を促進する。。は語が語られる。Fireshareは自己管理メディアとリンク共有を促進する。Fireshareは、自己管理メディアとリンク共有を促進する。Fireshareは、自己管理されるメディアとリンク共有を主軸とする。メディアは、共有が主軸とする。バージョン 1.7.8 より前は、ユーザ名フィールドに app/server/fireshare/auth.py に未認証の LDAP インジェクションが実装されており、認証バイパスおよびディレクトリの列挙が可能になっている。..。。この問題はバージョン1.7.8で修正された。......。....。................... 。。。",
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
      "kind": "vendor",
      "url": "https://github.com/fireshare-app/fireshare/security/advisories/GHSA-j6gq-jchg-q883",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-155389",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-155389"
    },
    {
      "kind": "patch",
      "url": "https://github.com/fireshare-app/fireshare/commit/b1318cf92d561f3c915c89331a90f0283cd64895",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/fireshare-app/fireshare/releases/tag/v1.7.8",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-21T18:19:58.050Z",
  "updatedAt": "2026-12-21T22:27:03.357Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# Fireshareは自己管理メディアとリンク共有を促進する。

- **ID**: CVE\-2026\-155389
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-21

## 概要（機械翻訳）

Fireshareは自己管理メディアとリンク共有を促進する。。は語が語られる。Fireshareは自己管理メディアとリンク共有を促進する。Fireshareは、自己管理メディアとリンク共有を促進する。Fireshareは、自己管理されるメディアとリンク共有を主軸とする。メディアは、共有が主軸とする。バージョン 1\.7\.8 より前は、ユーザ名フィールドに app/server/fireshare/auth\.py に未認証の LDAP インジェクションが実装されており、認証バイパスおよびディレクトリの列挙が可能になっている。\.\.。。この問題はバージョン1\.7\.8で修正された。\.\.\.\.\.\.。\.\.\.\.。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. 。。。

## 原文

Fireshare facilitates self\-hosted media and link sharing\. Prior to version 1\.7\.8, an unauthenticated LDAP Injection in app/server/fireshare/auth\.py for the username field, allowing authentication bypass and directory enumeration\. This issue has been patched in version 1\.7\.8\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/fireshare-app/fireshare/security/advisories/GHSA-j6gq-jchg-q883>)
- [NVD CVE\-2026\-155389](<https://nvd.nist.gov/vuln/detail/CVE-2026-155389>)
- [修正 \(github\.com\)](<https://github.com/fireshare-app/fireshare/commit/b1318cf92d561f3c915c89331a90f0283cd64895>)
- [github\.com](<https://github.com/fireshare-app/fireshare/releases/tag/v1.7.8>)
