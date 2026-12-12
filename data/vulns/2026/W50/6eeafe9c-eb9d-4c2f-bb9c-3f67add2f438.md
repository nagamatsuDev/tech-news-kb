---
{
  "uuid": "6eeafe9c-eb9d-4c2f-bb9c-3f67add2f438",
  "ids": [
    "CVE-2026-150006"
  ],
  "title": "Webmin 2.003 before 2.660 contains an incorrect permission assignment vulnerability in syslog/save_log.cgi that allows System Logs module...",
  "summary": "Webmin 2.003 before 2.660 contains an incorrect permission assignment vulnerability in syslog/save_log.cgi that allows System Logs module users to change any file's owner and mode as root. Attackers can save a log with a file destination pointing to files like /etc/shadow, applying mode 01204 before ACL checks run, exposing or altering system files.",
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
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-150006",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-150006"
    },
    {
      "kind": "patch",
      "url": "https://github.com/webmin/webmin/commit/309aa079ce59b8562fa4a76aec891140ff67c4ef",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/webmin/webmin/commit/562126206b9637b3b6fb5267d095f285e06284f9",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/webmin/webmin/blob/2.653/syslog/defaultacl#L1-L4",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/webmin/webmin/blob/2.653/syslog/save_log.cgi#L174-L189",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/webmin/webmin/releases/tag/2.660",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/webmin-2.003-before-2.660-incorrect-permission-assignment-via-syslog-save-log-cgi",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-11T17:20:46.200Z",
  "updatedAt": "2026-12-11T18:24:12.547Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# Webmin 2\.003 before 2\.660 contains an incorrect permission assignment vulnerability in syslog/save\_log\.cgi that allows System Logs module\.\.\.

- **ID**: CVE\-2026\-150006
- **危険度**: High（重要） (CVSS 7.2)
- **公開**: 2026-12-11

## 原文

Webmin 2\.003 before 2\.660 contains an incorrect permission assignment vulnerability in syslog/save\_log\.cgi that allows System Logs module users to change any file's owner and mode as root\. Attackers can save a log with a file destination pointing to files like /etc/shadow, applying mode 01204 before ACL checks run, exposing or altering system files\.

## リンク

- [NVD CVE\-2026\-150006](<https://nvd.nist.gov/vuln/detail/CVE-2026-150006>)
- [修正 \(github\.com\)](<https://github.com/webmin/webmin/commit/309aa079ce59b8562fa4a76aec891140ff67c4ef>)
- [修正 \(github\.com\)](<https://github.com/webmin/webmin/commit/562126206b9637b3b6fb5267d095f285e06284f9>)
- [github\.com](<https://github.com/webmin/webmin/blob/2.653/syslog/defaultacl#L1-L4>)
- [github\.com](<https://github.com/webmin/webmin/blob/2.653/syslog/save_log.cgi#L174-L189>)
- [github\.com](<https://github.com/webmin/webmin/releases/tag/2.660>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/webmin-2.003-before-2.660-incorrect-permission-assignment-via-syslog-save-log-cgi>)
