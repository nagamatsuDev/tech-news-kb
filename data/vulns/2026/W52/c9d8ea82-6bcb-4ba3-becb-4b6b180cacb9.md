---
{
  "uuid": "c9d8ea82-6bcb-4ba3-becb-4b6b180cacb9",
  "ids": [
    "CVE-2026-155390"
  ],
  "title": "Fireshare facilitates self-hosted media and link sharing.",
  "summary": "Fireshare facilitates self-hosted media and link sharing. Prior to version 1.7.9, an SSRF vulnerability where logged-in people can direct the server to send GET requests to arbitrary IP addresses or websites and even obtain the info downloaded through a separate API call, causing undesired information leaks and actions by malicious actors. If LDAP is not enabled, admin privilege is required to exploit this vulnerability. If LDAP is enabled with LDAP_ADMIN_GROUP properly set, then both non-admins and admins can exploit this vulnerability. This issue has been patched in version 1.7.9.",
  "titleJa": "Fireshareは自己管理メディアとリンク共有を促進する。",
  "summaryJa": "Fireshareは自己管理メディアとリンク共有を促進する。。ファイアシェア。Fireshareは自己管理メディアとリンク共有を促進する。Fireshareは、自己管理メディアとリンク共有を促進する。Fireshareは、自己管理メディアとリンク共有を促進する。Fireshareは、自己管理するメディアとリンク共有を自己管理する。Fireshareは、自己管理するメディアと、共有が共有する。が、共有される。が、共有が主軸となる。そのように、主軸となるメディアは、主軸が主軸となる。その主軸が主軸となる。が主軸が主軸となるのは、主軸が主軸が主軸となる。が主軸が主軸が主とするのは、主とするメディアが主とするメディアが主とするメディアととと、主とする。。が主とする。。が主が主が主が複数が複数が主が主が複数、主が主が複数が複数。。。。が複数が複数が複数が複数が複数が複数、主が複数が複数、主が複数が複数、主が複数、主。。が、主。。。が複数、主が複数。が複数。。。。。。。が複数。が複数が複数。。。。。。が、経済が、主。が、自。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。バージョン 1.7.9 より前は、ログインした人々がサーバーに GET リクエストを Hgrary IP アドレスまたは Web サイトに送信するよう指示し、また別の API コールを通じてダウンロードされた情報を取得して、望ましくない情報漏洩や悪意あるアクターによるアクションを引き起こす SSRF 脆弱性があった。........................................................................................................................................................................................................................................................................................................................................... ..................  ... .................. LDAPが有効になっていない場合は、この脆弱性を利用するには管理者権限が必要です。は、この脆弱性を利用する。は、 複数 が..で、........................................................................................................................................................................................................................    。。 。 。  。 。 。。 。 。. 。。。。。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:L/A:L",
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
      "url": "https://github.com/fireshare-app/fireshare/security/advisories/GHSA-rj8v-23p2-jprf",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-155390",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-155390"
    },
    {
      "kind": "patch",
      "url": "https://github.com/fireshare-app/fireshare/commit/9bd61ad30cc4bd6a0088e73353f6c27dad464488",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/fireshare-app/fireshare/pull/703",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/fireshare-app/fireshare/releases/tag/v1.7.9",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-21T18:19:58.233Z",
  "updatedAt": "2026-12-21T22:27:03.357Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# Fireshareは自己管理メディアとリンク共有を促進する。

- **ID**: CVE\-2026\-155390
- **危険度**: Critical（緊急） (CVSS 9.1)
- **公開**: 2026-12-21

## 概要（機械翻訳）

Fireshareは自己管理メディアとリンク共有を促進する。。ファイアシェア。Fireshareは自己管理メディアとリンク共有を促進する。Fireshareは、自己管理メディアとリンク共有を促進する。Fireshareは、自己管理メディアとリンク共有を促進する。Fireshareは、自己管理するメディアとリンク共有を自己管理する。Fireshareは、自己管理するメディアと、共有が共有する。が、共有される。が、共有が主軸となる。そのように、主軸となるメディアは、主軸が主軸となる。その主軸が主軸となる。が主軸が主軸となるのは、主軸が主軸が主軸となる。が主軸が主軸が主とするのは、主とするメディアが主とするメディアが主とするメディアととと、主とする。。が主とする。。が主が主が主が複数が複数が主が主が複数、主が主が複数が複数。。。。が複数が複数が複数が複数が複数が複数、主が複数が複数、主が複数が複数、主が複数、主。。が、主。。。が複数、主が複数。が複数。。。。。。。が複数。が複数が複数。。。。。。が、経済が、主。が、自。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。バージョン 1\.7\.9 より前は、ログインした人々がサーバーに GET リクエストを Hgrary IP アドレスまたは Web サイトに送信するよう指示し、また別の API コールを通じてダウンロードされた情報を取得して、望ましくない情報漏洩や悪意あるアクターによるアクションを引き起こす SSRF 脆弱性があった。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.  \.\.\. \.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. LDAPが有効になっていない場合は、この脆弱性を利用するには管理者権限が必要です。は、この脆弱性を利用する。は、 複数 が\.\.で、\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.    。。 。 。  。 。 。。 。 。\. 。。。。。。

## 原文

Fireshare facilitates self\-hosted media and link sharing\. Prior to version 1\.7\.9, an SSRF vulnerability where logged\-in people can direct the server to send GET requests to arbitrary IP addresses or websites and even obtain the info downloaded through a separate API call, causing undesired information leaks and actions by malicious actors\. If LDAP is not enabled, admin privilege is required to exploit this vulnerability\. If LDAP is enabled with LDAP\_ADMIN\_GROUP properly set, then both non\-admins and admins can exploit this vulnerability\. This issue has been patched in version 1\.7\.9\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/fireshare-app/fireshare/security/advisories/GHSA-rj8v-23p2-jprf>)
- [NVD CVE\-2026\-155390](<https://nvd.nist.gov/vuln/detail/CVE-2026-155390>)
- [修正 \(github\.com\)](<https://github.com/fireshare-app/fireshare/commit/9bd61ad30cc4bd6a0088e73353f6c27dad464488>)
- [修正 \(github\.com\)](<https://github.com/fireshare-app/fireshare/pull/703>)
- [github\.com](<https://github.com/fireshare-app/fireshare/releases/tag/v1.7.9>)
