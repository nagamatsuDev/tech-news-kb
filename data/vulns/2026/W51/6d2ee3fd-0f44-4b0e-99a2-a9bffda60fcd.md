---
{
  "uuid": "6d2ee3fd-0f44-4b0e-99a2-a9bffda60fcd",
  "ids": [
    "CVE-2026-145679"
  ],
  "title": "In PgBouncer 1.25.0 through 1.26.1, with auth_type = hba and an HBA file containing ldap rules for non-replication connections, the wrong...",
  "summary": "In PgBouncer 1.25.0 through 1.26.1, with auth_type = hba and an HBA file containing ldap rules for non-replication connections, the wrong HBA rule is checked for replication connections. An unauthenticated remote attacker can use this to log in as any user that has no entry in auth_file.",
  "titleJa": "PgBouncer 1.25.0から1.26.1では、auth_type = hbaおよび非複製接続用のldapルールを含むHBAファイルが間違っています。",
  "summaryJa": "PgBouncer 1.25.0から1.26.1では、auth_type = hbaおよび非複製接続用のldapルールを含むHBAファイルが、間違ったHBAルールが複製接続のためにチェックされる。認証されていないリモートアタッカーは、auth_file.com にエントリを持たない任意のユーザーとしてログインできます。。",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145679",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-145679"
    },
    {
      "kind": "reference",
      "url": "https://www.pgbouncer.org/changelog.html#pgbouncer-126x",
      "host": "www.pgbouncer.org",
      "label": "www.pgbouncer.org"
    }
  ],
  "publishedAt": "2026-12-16T15:17:57.317Z",
  "updatedAt": "2026-12-16T21:21:34.570Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# PgBouncer 1\.25\.0から1\.26\.1では、auth\_type \= hbaおよび非複製接続用のldapルールを含むHBAファイルが間違っています。

- **ID**: CVE\-2026\-145679
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-16

## 概要（機械翻訳）

PgBouncer 1\.25\.0から1\.26\.1では、auth\_type \= hbaおよび非複製接続用のldapルールを含むHBAファイルが、間違ったHBAルールが複製接続のためにチェックされる。認証されていないリモートアタッカーは、auth\_file\.com にエントリを持たない任意のユーザーとしてログインできます。。

## 原文

In PgBouncer 1\.25\.0 through 1\.26\.1, with auth\_type \= hba and an HBA file containing ldap rules for non\-replication connections, the wrong HBA rule is checked for replication connections\. An unauthenticated remote attacker can use this to log in as any user that has no entry in auth\_file\.

## リンク

- [NVD CVE\-2026\-145679](<https://nvd.nist.gov/vuln/detail/CVE-2026-145679>)
- [www\.pgbouncer\.org](<https://www.pgbouncer.org/changelog.html#pgbouncer-126x>)
