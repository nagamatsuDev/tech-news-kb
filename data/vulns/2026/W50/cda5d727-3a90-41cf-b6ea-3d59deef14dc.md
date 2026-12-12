---
{
  "uuid": "cda5d727-3a90-41cf-b6ea-3d59deef14dc",
  "ids": [
    "CVE-2026-149782"
  ],
  "title": "APScheduler 3.0.0 through 3.11.3 contains an unsafe deserialization vulnerability that allows attackers to execute code by tampering with...",
  "summary": "APScheduler 3.0.0 through 3.11.3 contains an unsafe deserialization vulnerability that allows attackers to execute code by tampering with persistent job store records. The _reconstitute_job() methods pass stored job_state bytes to pickle.loads() without integrity checks, letting attackers with backend write access insert crafted jobs that run code in scheduler processes.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.2,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://github.com/agronholm/apscheduler/security/advisories/GHSA-2r6w-vc63-g3hx",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149782",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149782"
    },
    {
      "kind": "reference",
      "url": "https://github.com/agronholm/apscheduler/blob/3.11.3/src/apscheduler/job.py#L296-L304",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/agronholm/apscheduler/blob/3.11.3/src/apscheduler/jobstores/mongodb.py#L129-L130",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/agronholm/apscheduler/blob/3.11.3/src/apscheduler/jobstores/redis.py#L130-L131",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/agronholm/apscheduler/blob/3.11.3/src/apscheduler/jobstores/sqlalchemy.py#L158-L159",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/apscheduler-3.0.0-through-3.11.3-unsafe-deserialization-via-persistent-job-stores",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-10T19:21:46.987Z",
  "updatedAt": "2026-12-11T17:16:44.043Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# APScheduler 3\.0\.0 through 3\.11\.3 contains an unsafe deserialization vulnerability that allows attackers to execute code by tampering with\.\.\.

- **ID**: CVE\-2026\-149782
- **危険度**: High（重要） (CVSS 7.2)
- **公開**: 2026-12-10

## 原文

APScheduler 3\.0\.0 through 3\.11\.3 contains an unsafe deserialization vulnerability that allows attackers to execute code by tampering with persistent job store records\. The \_reconstitute\_job\(\) methods pass stored job\_state bytes to pickle\.loads\(\) without integrity checks, letting attackers with backend write access insert crafted jobs that run code in scheduler processes\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/agronholm/apscheduler/security/advisories/GHSA-2r6w-vc63-g3hx>)
- [NVD CVE\-2026\-149782](<https://nvd.nist.gov/vuln/detail/CVE-2026-149782>)
- [github\.com](<https://github.com/agronholm/apscheduler/blob/3.11.3/src/apscheduler/job.py#L296-L304>)
- [github\.com](<https://github.com/agronholm/apscheduler/blob/3.11.3/src/apscheduler/jobstores/mongodb.py#L129-L130>)
- [github\.com](<https://github.com/agronholm/apscheduler/blob/3.11.3/src/apscheduler/jobstores/redis.py#L130-L131>)
- [github\.com](<https://github.com/agronholm/apscheduler/blob/3.11.3/src/apscheduler/jobstores/sqlalchemy.py#L158-L159>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/apscheduler-3.0.0-through-3.11.3-unsafe-deserialization-via-persistent-job-stores>)
