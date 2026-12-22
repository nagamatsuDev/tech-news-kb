---
{
  "uuid": "dd7bac67-93cb-4dde-8ce8-0d5eb8fd0350",
  "ids": [
    "CVE-2026-133962"
  ],
  "title": "A user who can set their own preferences for spamd can call internal functions of spamd, and so end scans of other users' mail, in SpamAs...",
  "summary": "A user who can set their own preferences for spamd can call internal functions of spamd, and so end scans of other users' mail, in SpamAssassin.\n  This issue affects Apache SpamAssassin: from 3.4.0 before 4.0.3.\n  Users are recommended to upgrade to version 4.0.3, which fixes the issue.",
  "titleJa": "Spamd用に独自の環境設定を設定できるユーザーは、Spamdの内部機能を呼び出し、それにより他のユーザーのメールをスキャンして送信することができる。",
  "summaryJa": "Spamd用に独自の環境設定を設定できるユーザーは、Spamdの内部機能を呼び出し、SpamAssassinで他のユーザーのメールをスキャンして送信できます。この問題はApache SpamAssassinに影響する。4.5.0から4.3まで。。ユーザはバージョン4.0.3へのアップグレードを推奨される。この問題は解決される。は.が.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133962",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-133962"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread.html/7o6skkx9zto3jdtofrtns0qkwd8yoq99",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-17T16:18:21.007Z",
  "updatedAt": "2026-12-21T22:19:22.057Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W51"
}
---

# Spamd用に独自の環境設定を設定できるユーザーは、Spamdの内部機能を呼び出し、それにより他のユーザーのメールをスキャンして送信することができる。

- **ID**: CVE\-2026\-133962
- **危険度**: Critical（緊急） (CVSS 9.1)
- **公開**: 2026-12-17

## 概要（機械翻訳）

Spamd用に独自の環境設定を設定できるユーザーは、Spamdの内部機能を呼び出し、SpamAssassinで他のユーザーのメールをスキャンして送信できます。この問題はApache SpamAssassinに影響する。4\.5\.0から4\.3まで。。ユーザはバージョン4\.0\.3へのアップグレードを推奨される。この問題は解決される。は\.が\.

## 原文

A user who can set their own preferences for spamd can call internal functions of spamd, and so end scans of other users' mail, in SpamAssassin\.  
  This issue affects Apache SpamAssassin\: from 3\.4\.0 before 4\.0\.3\.  
  Users are recommended to upgrade to version 4\.0\.3, which fixes the issue\.

## リンク

- [NVD CVE\-2026\-133962](<https://nvd.nist.gov/vuln/detail/CVE-2026-133962>)
- [lists\.apache\.org](<https://lists.apache.org/thread.html/7o6skkx9zto3jdtofrtns0qkwd8yoq99>)
