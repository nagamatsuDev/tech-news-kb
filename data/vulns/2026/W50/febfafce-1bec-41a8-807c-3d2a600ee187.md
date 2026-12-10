---
{
  "uuid": "febfafce-1bec-41a8-807c-3d2a600ee187",
  "ids": [
    "CVE-2026-149019"
  ],
  "title": "Two releases of psqlODBC introduced or made reachable again five defects while fixing earlier ones.",
  "summary": "Two releases of psqlODBC introduced or made reachable again five defects while fixing earlier ones. 18.00.0007 introduced the first two, and 18.00.0008 the other three.\n\nSQL injection with the BIG5 client encoding (18.00.0007 and 18.00.0008). With client encoding BIG5 and a database encoded in EUC_TW or MULE_INTERNAL, anyone who controls one bound string parameter, or one name passed to a catalog function such as SQLTables, can run SQL with the privileges of the application's database role. This affects statements whose parameters the driver writes into the SQL text itself: static and keyset cursors by default, and forward-only cursors with UseServerSidePrepare=0 or UseDeclareFetch=1. UTF8 databases are not affected. The fix for CVE-2026-136500 in 18.00.0007 introduced it.\n\nOut-of-bounds write after a failed backward scroll (18.00.0007 and 18.00.0008). With UseDeclareFetch=1, when the server answers a backward scroll with an unexpected row count, a later SQLBulkOperations or SQLSetPos with SQL_ADD writes past the end of a driver buffer. A hostile server, or the owner of a view the application reads, can cause it. The application can crash. The fix for CVE-2026-136514 in 18.00.0007 introduced it.\n\nUnterminated connection string from SQLDriverConnect (18.00.0008). When the completed connection string does not fit the application's output buffer, SQLDriverConnect can return it without a terminating NUL. On unixODBC, a Unicode application that uses the ANSI driver then gets bytes written past its buffer and can crash. Other applications read past the buffer. A user who can choose the length of their own password can cause it. The defect is older; 18.00.0008 made it reachable again.\n\nSQL injection when batched INSERTs are folded (18.00.0008). When an application executes an INSERT with a parameter array, 18.00.0008 folds the rows into one multi-row INSERT. For some statements that contain an ODBC {fn ...} escape, whoever supplies the value of one row can run SQL with the privileges of the application's database role.\n\nMSDTC commit hangs (18.00.0008, Windows only). When a connection enlisted in an MSDTC transaction loses its session and the application then disconnects it, the commit of the distributed transaction never returns. The other participants stay prepared and keep their locks until an administrator resolves the transaction. A dropped network connection, a server restart or pg_terminate_backend() is enough to cause it.\n\nThis is fixed in psqlODBC 18.00.0009.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [
    "Windows"
  ],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/postgresql-interfaces/psqlodbc/security/advisories/GHSA-hc73-gc9f-2gmm",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149019",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149019"
    },
    {
      "kind": "reference",
      "url": "https://odbc.postgresql.org/changelog/",
      "host": "odbc.postgresql.org",
      "label": "odbc.postgresql.org"
    }
  ],
  "publishedAt": "2026-12-09T21:41:44.797Z",
  "updatedAt": "2026-12-09T21:41:44.797Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# Two releases of psqlODBC introduced or made reachable again five defects while fixing earlier ones\.

- **ID**: CVE\-2026\-149019
- **危険度**: High（重要） (CVSS 8.1)
- **OS**: Windows
- **公開**: 2026-12-09

## 原文

Two releases of psqlODBC introduced or made reachable again five defects while fixing earlier ones\. 18\.00\.0007 introduced the first two, and 18\.00\.0008 the other three\.
  
SQL injection with the BIG5 client encoding \(18\.00\.0007 and 18\.00\.0008\)\. With client encoding BIG5 and a database encoded in EUC\_TW or MULE\_INTERNAL, anyone who controls one bound string parameter, or one name passed to a catalog function such as SQLTables, can run SQL with the privileges of the application's database role\. This affects statements whose parameters the driver writes into the SQL text itself\: static and keyset cursors by default, and forward\-only cursors with UseServerSidePrepare\=0 or UseDeclareFetch\=1\. UTF8 databases are not affected\. The fix for CVE\-2026\-136500 in 18\.00\.0007 introduced it\.
  
Out\-of\-bounds write after a failed backward scroll \(18\.00\.0007 and 18\.00\.0008\)\. With UseDeclareFetch\=1, when the server answers a backward scroll with an unexpected row count, a later SQLBulkOperations or SQLSetPos with SQL\_ADD writes past the end of a driver buffer\. A hostile server, or the owner of a view the application reads, can cause it\. The application can crash\. The fix for CVE\-2026\-136514 in 18\.00\.0007 introduced it\.
  
Unterminated connection string from SQLDriverConnect \(18\.00\.0008\)\. When the completed connection string does not fit the application's output buffer, SQLDriverConnect can return it without a terminating NUL\. On unixODBC, a Unicode application that uses the ANSI driver then gets bytes written past its buffer and can crash\. Other applications read past the buffer\. A user who can choose the length of their own password can cause it\. The defect is older; 18\.00\.0008 made it reachable again\.
  
SQL injection when batched INSERTs are folded \(18\.00\.0008\)\. When an application executes an INSERT with a parameter array, 18\.00\.0008 folds the rows into one multi\-row INSERT\. For some statements that contain an ODBC \{fn \.\.\.\} escape, whoever supplies the value of one row can run SQL with the privileges of the application's database role\.
  
MSDTC commit hangs \(18\.00\.0008, Windows only\)\. When a connection enlisted in an MSDTC transaction loses its session and the application then disconnects it, the commit of the distributed transaction never returns\. The other participants stay prepared and keep their locks until an administrator resolves the transaction\. A dropped network connection, a server restart or pg\_terminate\_backend\(\) is enough to cause it\.
  
This is fixed in psqlODBC 18\.00\.0009\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/postgresql-interfaces/psqlodbc/security/advisories/GHSA-hc73-gc9f-2gmm>)
- [NVD CVE\-2026\-149019](<https://nvd.nist.gov/vuln/detail/CVE-2026-149019>)
- [odbc\.postgresql\.org](<https://odbc.postgresql.org/changelog/>)
