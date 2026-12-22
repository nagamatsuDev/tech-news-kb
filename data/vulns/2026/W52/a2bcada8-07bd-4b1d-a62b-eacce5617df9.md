---
{
  "uuid": "a2bcada8-07bd-4b1d-a62b-eacce5617df9",
  "ids": [
    "CVE-2026-156301"
  ],
  "title": "HeadlessX before 2.2.0 contains a default credentials vulnerability where its Docker Compose stack exposes PostgreSQL and Redis on all in...",
  "summary": "HeadlessX before 2.2.0 contains a default credentials vulnerability where its Docker Compose stack exposes PostgreSQL and Redis on all interfaces with weak or no authentication. Unauthenticated network attackers can log in to PostgreSQL as postgres:postgres or connect to passwordless Redis to read or alter API keys, job results, and job queue state.",
  "titleJa": "ヘッドレスX before 2.2.0にはデフォルトの認証脆弱性が含まれている。",
  "summaryJa": "ヘッドレスX before 2.2.0にはデフォルトの認証脆弱性が含まれている。これは、Docker Composeスタックが、弱いか、認証がないかにかかわらず、すべてのインターフェースでPostgreSQLとRedisを公開する。は、既定の認証脆弱性がある。は、PostgreSQLとRedisが、そのように定義されている。は、.が、.が、.、.は、.が、.が、その.が、その“デフォルトの.が、その“デフォルト”である。認証されていないネットワーク攻撃者は Postgres:postgres として PostgreSQL にログインしたり、パスワードレス Redis に接続して API キー、ジョブ結果、ジョブキューの状態を読み込みまたは変更できます。。は........................... Postgres にログインできます。。",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-156301",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-156301"
    },
    {
      "kind": "patch",
      "url": "https://github.com/saifyxpro/HeadlessX/commit/cb8155d6aba8b677132b0049dc5142afb95bbf76",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/saifyxpro/HeadlessX/blob/v2.1.2/infra/docker/.env.example#L16-L29",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/saifyxpro/HeadlessX/blob/v2.1.2/infra/docker/docker-compose.yml#L2-L26",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/saifyxpro/HeadlessX/releases/tag/v2.2.0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/headlessx-before-2.2.0-default-credentials-via-exposed-postgresql-and-redis",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-21T09:50:51.570Z",
  "updatedAt": "2026-12-21T20:18:37.743Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# ヘッドレスX before 2\.2\.0にはデフォルトの認証脆弱性が含まれている。

- **ID**: CVE\-2026\-156301
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-21

## 概要（機械翻訳）

ヘッドレスX before 2\.2\.0にはデフォルトの認証脆弱性が含まれている。これは、Docker Composeスタックが、弱いか、認証がないかにかかわらず、すべてのインターフェースでPostgreSQLとRedisを公開する。は、既定の認証脆弱性がある。は、PostgreSQLとRedisが、そのように定義されている。は、\.が、\.が、\.、\.は、\.が、\.が、その\.が、その“デフォルトの\.が、その“デフォルト”である。認証されていないネットワーク攻撃者は Postgres\:postgres として PostgreSQL にログインしたり、パスワードレス Redis に接続して API キー、ジョブ結果、ジョブキューの状態を読み込みまたは変更できます。。は\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. Postgres にログインできます。。

## 原文

HeadlessX before 2\.2\.0 contains a default credentials vulnerability where its Docker Compose stack exposes PostgreSQL and Redis on all interfaces with weak or no authentication\. Unauthenticated network attackers can log in to PostgreSQL as postgres\:postgres or connect to passwordless Redis to read or alter API keys, job results, and job queue state\.

## リンク

- [NVD CVE\-2026\-156301](<https://nvd.nist.gov/vuln/detail/CVE-2026-156301>)
- [修正 \(github\.com\)](<https://github.com/saifyxpro/HeadlessX/commit/cb8155d6aba8b677132b0049dc5142afb95bbf76>)
- [github\.com](<https://github.com/saifyxpro/HeadlessX/blob/v2.1.2/infra/docker/.env.example#L16-L29>)
- [github\.com](<https://github.com/saifyxpro/HeadlessX/blob/v2.1.2/infra/docker/docker-compose.yml#L2-L26>)
- [github\.com](<https://github.com/saifyxpro/HeadlessX/releases/tag/v2.2.0>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/headlessx-before-2.2.0-default-credentials-via-exposed-postgresql-and-redis>)
