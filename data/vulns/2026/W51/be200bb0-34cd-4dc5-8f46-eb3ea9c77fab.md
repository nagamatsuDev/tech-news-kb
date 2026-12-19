---
{
  "uuid": "be200bb0-34cd-4dc5-8f46-eb3ea9c77fab",
  "ids": [
    "CVE-2026-153047"
  ],
  "title": "Improper authorization in OVN network configuration in LXD allows an authenticated user in a restricted project to hijack external or cro...",
  "summary": "Improper authorization in OVN network configuration in LXD allows an authenticated user in a restricted project to hijack external or cross-project IP addresses, intercept traffic, announce arbitrary BGP prefixes, and modify or view other projects' network resources via unauthorized addresses, routes, NAT entries, or peerings.",
  "titleJa": "LXDのOVNネットワーク構成における不適切な承認は、制限されたプロジェクトの認証済みユーザが外部またはクラスタをハイジャックすることを可能にする。",
  "summaryJa": "LXDのOVNネットワーク構成における不適切な承認は、制限されたプロジェクト内の認証されたユーザが、外部またはプロジェクト間のIPアドレスをハイジャックし、トラフィックをインターセプトし、BGPプレフィックスを発表し、他のプロジェクトのネットワークリソースを不正なアドレス、ルート、NATエントリ、ピアリングで修正または表示できるようにする。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.9,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:L/I:H/A:H",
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
      "url": "https://github.com/canonical/lxd/security/advisories/GHSA-5xhv-jp7g-fwpq",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-153047",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-153047"
    },
    {
      "kind": "reference",
      "url": "https://discourse.ubuntu.com/t/security-advisory-fixes-available-for-multiple-vulnerabilities-affecting-lxd/93377",
      "host": "discourse.ubuntu.com",
      "label": "discourse.ubuntu.com"
    }
  ],
  "publishedAt": "2026-12-18T16:18:12.183Z",
  "updatedAt": "2026-12-18T18:19:11.793Z",
  "firstSeenAt": "2026-12-19T01:52:55.936Z",
  "week": "2026-W51"
}
---

# LXDのOVNネットワーク構成における不適切な承認は、制限されたプロジェクトの認証済みユーザが外部またはクラスタをハイジャックすることを可能にする。

- **ID**: CVE\-2026\-153047
- **危険度**: Critical（緊急） (CVSS 9.9)
- **公開**: 2026-12-18

## 概要（機械翻訳）

LXDのOVNネットワーク構成における不適切な承認は、制限されたプロジェクト内の認証されたユーザが、外部またはプロジェクト間のIPアドレスをハイジャックし、トラフィックをインターセプトし、BGPプレフィックスを発表し、他のプロジェクトのネットワークリソースを不正なアドレス、ルート、NATエントリ、ピアリングで修正または表示できるようにする。

## 原文

Improper authorization in OVN network configuration in LXD allows an authenticated user in a restricted project to hijack external or cross\-project IP addresses, intercept traffic, announce arbitrary BGP prefixes, and modify or view other projects' network resources via unauthorized addresses, routes, NAT entries, or peerings\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/canonical/lxd/security/advisories/GHSA-5xhv-jp7g-fwpq>)
- [NVD CVE\-2026\-153047](<https://nvd.nist.gov/vuln/detail/CVE-2026-153047>)
- [discourse\.ubuntu\.com](<https://discourse.ubuntu.com/t/security-advisory-fixes-available-for-multiple-vulnerabilities-affecting-lxd/93377>)
