---
{
  "uuid": "cdaddaad-2652-431f-b93c-dde68c4beb37",
  "ids": [
    "CVE-2026-64884"
  ],
  "title": "An incomplete restricted-class check in the Velocity template sandbox (SecureIntrospectorImpl) in dotCMS versions before 26.09.23-01 (25....",
  "summary": "An incomplete restricted-class check in the Velocity template sandbox (SecureIntrospectorImpl) in dotCMS versions before 26.09.23-01 (25.07.10 LTS before v21) allows an authenticated back-end user who can run Velocity scripts, without administrator rights, to call methods on file-system, I/O stream and network-resource objects. The user can read and write any file the dotCMS service account can access, including signing keys and stored secrets, and execute operating-system commands on the server. This issue is distinct from SI-74. Fixed in 26.09.23-01 and later, and in 25.07.10 LTS v21. The sandbox now denies method calls on the file, path, stream, channel, file-system, URL and URI type families, including their subclasses and platform implementations.",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.4,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-64884",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-64884"
    },
    {
      "kind": "reference",
      "url": "https://dev.dotcms.com/docs/manage/access-and-security/security-and-privacy/known-security-issues?issueNumber=SI-79",
      "host": "dev.dotcms.com",
      "label": "dev.dotcms.com"
    }
  ],
  "publishedAt": "2026-12-04T20:19:42.260Z",
  "updatedAt": "2026-12-09T20:26:00.303Z",
  "firstSeenAt": "2026-12-05T04:03:33.177Z",
  "week": "2026-W49",
  "titleJa": "ドットCMSのバージョン26.09.23-01(25....)以前のVelocityテンプレートサンドボックス(SecureIntrospectorImpl)の不完全な制限クラスチェック。",
  "summaryJa": "ドットCMSのバージョン26.09.23-01(v21以前の25.07.10 LTS)以前のVelocityテンプレートサンドボックス(SecureIntrospectorImpl)の非完全な制限クラスチェックは、管理者権限なしでVelocityスクリプトを実行可能な認証されたバックエンドユーザがファイルシステム、I/Oストリーム、ネットワークリソースオブジェクトでメソッドを呼び出すことを可能にする。....は、......................................................................................................................................................................................................................................................................................................................................................................................................................... ...  .........     ...     ...       ユーザは、キーや保存された秘密の署名や、サーバー上のオペレーティングシステムコマンドの実行など、dotCMSサービスアカウントがアクセス可能な任意のファイルを読み書きできます。は、.............................................................................................................................................................................................................................. .  .   ファイル     .      ファイル       この問題とSI-74は区別される。 。 ) 。 ) 。 ) 。 ) 。 ) 。 。 ) 。 。 ) 。 ) 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。、、。。。。。。。。。。。。。。。。。。。、。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"
}
---

# ドットCMSのバージョン26\.09\.23\-01\(25\.\.\.\.\)以前のVelocityテンプレートサンドボックス\(SecureIntrospectorImpl\)の不完全な制限クラスチェック。

- **ID**: CVE\-2026\-64884
- **危険度**: Critical（緊急） (CVSS 9.4)
- **公開**: 2026-12-04

## 概要（機械翻訳）

ドットCMSのバージョン26\.09\.23\-01\(v21以前の25\.07\.10 LTS\)以前のVelocityテンプレートサンドボックス\(SecureIntrospectorImpl\)の非完全な制限クラスチェックは、管理者権限なしでVelocityスクリプトを実行可能な認証されたバックエンドユーザがファイルシステム、I/Oストリーム、ネットワークリソースオブジェクトでメソッドを呼び出すことを可能にする。\.\.\.\.は、\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \.\.\.  \.\.\.\.\.\.\.\.\.     \.\.\.     \.\.\.       ユーザは、キーや保存された秘密の署名や、サーバー上のオペレーティングシステムコマンドの実行など、dotCMSサービスアカウントがアクセス可能な任意のファイルを読み書きできます。は、\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \.  \.   ファイル     \.      ファイル       この問題とSI\-74は区別される。 。 \) 。 \) 。 \) 。 \) 。 \) 。 。 \) 。 。 \) 。 \) 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。、、。。。。。。。。。。。。。。。。。。。、。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。

## 原文

An incomplete restricted\-class check in the Velocity template sandbox \(SecureIntrospectorImpl\) in dotCMS versions before 26\.09\.23\-01 \(25\.07\.10 LTS before v21\) allows an authenticated back\-end user who can run Velocity scripts, without administrator rights, to call methods on file\-system, I/O stream and network\-resource objects\. The user can read and write any file the dotCMS service account can access, including signing keys and stored secrets, and execute operating\-system commands on the server\. This issue is distinct from SI\-74\. Fixed in 26\.09\.23\-01 and later, and in 25\.07\.10 LTS v21\. The sandbox now denies method calls on the file, path, stream, channel, file\-system, URL and URI type families, including their subclasses and platform implementations\.

## リンク

- [NVD CVE\-2026\-64884](<https://nvd.nist.gov/vuln/detail/CVE-2026-64884>)
- [dev\.dotcms\.com](<https://dev.dotcms.com/docs/manage/access-and-security/security-and-privacy/known-security-issues?issueNumber=SI-79>)
