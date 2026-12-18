---
{
  "uuid": "bbc9bc9a-bd9d-4dd2-afeb-a2f676d1ee03",
  "ids": [
    "CVE-2026-121840"
  ],
  "title": "A flaw was found in the Quarkus HTTP security component, which is used to manage access controls for web applications.",
  "summary": "A flaw was found in the Quarkus HTTP security component, which is used to manage access controls for web applications. The issue occurs when the system incorrectly merges different security policies for the same web path, causing it to ignore required authentication rules in favor of public access rules. An unauthenticated attacker could exploit this to bypass security protections and access restricted parts of the application.",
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
      "kind": "vendor",
      "url": "https://access.redhat.com/errata/RHSA-2026:112792",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/errata/RHSA-2026:112897",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/security/cve/CVE-2026-121840",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-121840",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-121840"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2566746",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    }
  ],
  "publishedAt": "2026-12-11T17:20:33.157Z",
  "updatedAt": "2026-12-16T03:17:48.953Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50",
  "titleJa": "欠陥はQuarkus HTTPセキュリティコンポーネントに見出され、Webアプリケーションへのアクセス管理に使われている。",
  "summaryJa": "欠陥はQuarkus HTTPセキュリティコンポーネントに見出され、Webアプリケーションへのアクセス管理に使用されている。は、Webアプリケーションへのアクセス管理に利用される。この問題は、システムが同じWebパスに対して異なるセキュリティポリシーを誤ってマージし、パブリックアクセス規則に好意的な要求された認証規則を無視した場合に発生する。認証されていない攻撃者は、セキュリティ保護を回避し、アプリケーションの制限された部分にアクセスするためにこれを利用することができる。。"
}
---

# 欠陥はQuarkus HTTPセキュリティコンポーネントに見出され、Webアプリケーションへのアクセス管理に使われている。

- **ID**: CVE\-2026\-121840
- **危険度**: Critical（緊急） (CVSS 9.1)
- **公開**: 2026-12-11

## 概要（機械翻訳）

欠陥はQuarkus HTTPセキュリティコンポーネントに見出され、Webアプリケーションへのアクセス管理に使用されている。は、Webアプリケーションへのアクセス管理に利用される。この問題は、システムが同じWebパスに対して異なるセキュリティポリシーを誤ってマージし、パブリックアクセス規則に好意的な要求された認証規則を無視した場合に発生する。認証されていない攻撃者は、セキュリティ保護を回避し、アプリケーションの制限された部分にアクセスするためにこれを利用することができる。。

## 原文

A flaw was found in the Quarkus HTTP security component, which is used to manage access controls for web applications\. The issue occurs when the system incorrectly merges different security policies for the same web path, causing it to ignore required authentication rules in favor of public access rules\. An unauthenticated attacker could exploit this to bypass security protections and access restricted parts of the application\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:112792>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/errata/RHSA-2026:112897>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-121840>)
- [NVD CVE\-2026\-121840](<https://nvd.nist.gov/vuln/detail/CVE-2026-121840>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2566746>)
