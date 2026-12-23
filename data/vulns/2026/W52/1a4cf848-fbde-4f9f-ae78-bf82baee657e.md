---
{
  "uuid": "1a4cf848-fbde-4f9f-ae78-bf82baee657e",
  "ids": [
    "CVE-2026-135903"
  ],
  "title": "Improper Privilege Management vulnerability in Apache Syncope.",
  "summary": "Improper Privilege Management vulnerability in Apache Syncope.\n\n\n\nSelf-update endpoint allows any authenticated user to move their identity to an arbitrary Realm without administrative approval.\n\nThis issue affects Apache Syncope: from 4.0.7 through 4.0.9, from 4.1.2 through 4.1.4.\n\n\n\nUsers are recommended to upgrade to version 4.1.5, which fixes the issue.",
  "titleJa": "Apache Syncope の不適切なプライバシ管理脆弱性。",
  "summaryJa": "Apache Syncope の不適切なプライバシ管理脆弱性。。。自己更新エンドポイントは、任意の認証されたユーザが管理承認なしに、自分のIDを任意の領域に移動させることができる。)。この問題はApache Syncopeに4.0.7から4.0.9まで、4.1.2から4.1.4まで影響する。",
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
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135903",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-135903"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread.html/26h3zvtdgm9krrjzlhtvtj14s21g32bg",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-22T18:19:30.093Z",
  "updatedAt": "2026-12-22T18:19:30.240Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# Apache Syncope の不適切なプライバシ管理脆弱性。

- **ID**: CVE\-2026\-135903
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-22

## 概要（機械翻訳）

Apache Syncope の不適切なプライバシ管理脆弱性。。。自己更新エンドポイントは、任意の認証されたユーザが管理承認なしに、自分のIDを任意の領域に移動させることができる。\)。この問題はApache Syncopeに4\.0\.7から4\.0\.9まで、4\.1\.2から4\.1\.4まで影響する。

## 原文

Improper Privilege Management vulnerability in Apache Syncope\.
  
Self\-update endpoint allows any authenticated user to move their identity to an arbitrary Realm without administrative approval\.
  
This issue affects Apache Syncope\: from 4\.0\.7 through 4\.0\.9, from 4\.1\.2 through 4\.1\.4\.
  
Users are recommended to upgrade to version 4\.1\.5, which fixes the issue\.

## リンク

- [NVD CVE\-2026\-135903](<https://nvd.nist.gov/vuln/detail/CVE-2026-135903>)
- [lists\.apache\.org](<https://lists.apache.org/thread.html/26h3zvtdgm9krrjzlhtvtj14s21g32bg>)
