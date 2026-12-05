---
{
  "uuid": "4df0dc98-c9e5-4d5c-9309-41ccae6eafde",
  "ids": [
    "CVE-2026-142192"
  ],
  "title": "Knex through 3.3.0 contains an sql injection vulnerability in the Oracle dialect refreshMaterializedView() that allows attackers to injec...",
  "summary": "Knex through 3.3.0 contains an sql injection vulnerability in the Oracle dialect refreshMaterializedView() that allows attackers to inject PL/SQL by supplying crafted view or schema names. Attackers can include a single quote to close the DBMS_MVIEW.REFRESH literal and append arbitrary PL/SQL statements that run with the database connection's privileges.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142192",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142192"
    },
    {
      "kind": "reference",
      "url": "https://github.com/knex/knex/blob/3.3.0/lib/dialects/oracle/schema/oracle-compiler.js#L107-L113",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/knex-through-3.3.0-sql-injection-via-oracle-refreshmaterializedview-view-name",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-02T17:17:40.360Z",
  "updatedAt": "2026-12-04T16:29:40.940Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# Knex through 3\.3\.0 contains an sql injection vulnerability in the Oracle dialect refreshMaterializedView\(\) that allows attackers to injec\.\.\.

- **ID**: CVE\-2026\-142192
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-02

## 原文

Knex through 3\.3\.0 contains an sql injection vulnerability in the Oracle dialect refreshMaterializedView\(\) that allows attackers to inject PL/SQL by supplying crafted view or schema names\. Attackers can include a single quote to close the DBMS\_MVIEW\.REFRESH literal and append arbitrary PL/SQL statements that run with the database connection's privileges\.

## リンク

- [NVD CVE\-2026\-142192](<https://nvd.nist.gov/vuln/detail/CVE-2026-142192>)
- [github\.com](<https://github.com/knex/knex/blob/3.3.0/lib/dialects/oracle/schema/oracle-compiler.js#L107-L113>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/knex-through-3.3.0-sql-injection-via-oracle-refreshmaterializedview-view-name>)
