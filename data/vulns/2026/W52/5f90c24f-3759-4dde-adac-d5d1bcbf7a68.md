---
{
  "uuid": "5f90c24f-3759-4dde-adac-d5d1bcbf7a68",
  "ids": [
    "CVE-2026-159548"
  ],
  "title": "A flaw was found in the OpenShift PTP Operator.",
  "summary": "A flaw was found in the OpenShift PTP Operator. When OLMv0 role aggregation is enabled, a user with namespace edit or admin can create or update PTP custom resources that the operator reconciles with elevated privileges. On affected OpenShift 4.12 through 4.15 streams, those resources can be acted on outside the intended administrative boundary.",
  "titleJa": "OpenShift PTP Operatorには、欠陥が発見された。",
  "summaryJa": "OpenShift PTP Operatorに欠陥が発見された。。。。。。。。。。。。。。。。。。。OLMv0 の役割集約が有効になっている場合、ネームスペース編集または管理を持つユーザーは、オペレータが上位のプライバシと照合する PTP カスタムリソースを作成または更新できます。。 )。影響を受けるOpenShift 4.12から4.15ストリームでは、これらのリソースは意図した管理境界の外側で動作することができる。は、.....のコードが.である。",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://access.redhat.com/kb/7151225",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/security/cve/CVE-2026-133354",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://access.redhat.com/security/cve/CVE-2026-159548",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159548",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-159548"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2606207",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    }
  ],
  "publishedAt": "2026-12-24T18:19:06.377Z",
  "updatedAt": "2026-12-24T19:18:31.270Z",
  "firstSeenAt": "2026-12-25T02:53:11.845Z",
  "week": "2026-W52"
}
---

# OpenShift PTP Operatorには、欠陥が発見された。

- **ID**: CVE\-2026\-159548
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-24

## 概要（機械翻訳）

OpenShift PTP Operatorに欠陥が発見された。。。。。。。。。。。。。。。。。。。OLMv0 の役割集約が有効になっている場合、ネームスペース編集または管理を持つユーザーは、オペレータが上位のプライバシと照合する PTP カスタムリソースを作成または更新できます。。 \)。影響を受けるOpenShift 4\.12から4\.15ストリームでは、これらのリソースは意図した管理境界の外側で動作することができる。は、\.\.\.\.\.のコードが\.である。

## 原文

A flaw was found in the OpenShift PTP Operator\. When OLMv0 role aggregation is enabled, a user with namespace edit or admin can create or update PTP custom resources that the operator reconciles with elevated privileges\. On affected OpenShift 4\.12 through 4\.15 streams, those resources can be acted on outside the intended administrative boundary\.

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/kb/7151225>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-133354>)
- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-159548>)
- [NVD CVE\-2026\-159548](<https://nvd.nist.gov/vuln/detail/CVE-2026-159548>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2606207>)
