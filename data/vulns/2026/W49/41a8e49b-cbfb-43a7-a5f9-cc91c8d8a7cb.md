---
{
  "uuid": "41a8e49b-cbfb-43a7-a5f9-cc91c8d8a7cb",
  "ids": [
    "CVE-2026-124295"
  ],
  "title": "Net::Server::PSGI versions through 2.018 for Perl allow one malformed request to kill a worker or stop a single-process server, as proces...",
  "summary": "Net::Server::PSGI versions through 2.018 for Perl allow one malformed request to kill a worker or stop a single-process server, as process_request re-throws the error after sending a 500 response.\n\nWhen header parsing or the application dies, process_request sends the 500 response and then dies with the same error. Nothing above it catches the error without re-throwing it: a PreFork child exits, and the Single server type, whose accept loop has no eval, ends the server.\n\nA remote attacker can kill one worker per request under PreFork, the default server type, for example with an unknown method such as FOO, and can stop a Single server outright.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-124295",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-124295"
    },
    {
      "kind": "reference",
      "url": "https://metacpan.org/release/BBB/Net-Server-2.018/source/lib/Net/Server/PSGI.pm",
      "host": "metacpan.org",
      "label": "metacpan.org"
    },
    {
      "kind": "reference",
      "url": "https://security.metacpan.org/patches/N/Net-Server/2.018/CVE-2026-124295-r1.patch",
      "host": "security.metacpan.org",
      "label": "security.metacpan.org"
    }
  ],
  "publishedAt": "2026-11-30T00:17:58.110Z",
  "updatedAt": "2026-12-03T22:17:29.607Z",
  "firstSeenAt": "2026-12-04T11:25:46.745Z",
  "week": "2026-W49"
}
---

# Net\:\:Server\:\:PSGI versions through 2\.018 for Perl allow one malformed request to kill a worker or stop a single\-process server, as proces\.\.\.

- **ID**: CVE\-2026\-124295
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-11-30

## 原文

Net\:\:Server\:\:PSGI versions through 2\.018 for Perl allow one malformed request to kill a worker or stop a single\-process server, as process\_request re\-throws the error after sending a 500 response\.
  
When header parsing or the application dies, process\_request sends the 500 response and then dies with the same error\. Nothing above it catches the error without re\-throwing it\: a PreFork child exits, and the Single server type, whose accept loop has no eval, ends the server\.
  
A remote attacker can kill one worker per request under PreFork, the default server type, for example with an unknown method such as FOO, and can stop a Single server outright\.

## リンク

- [NVD CVE\-2026\-124295](<https://nvd.nist.gov/vuln/detail/CVE-2026-124295>)
- [metacpan\.org](<https://metacpan.org/release/BBB/Net-Server-2.018/source/lib/Net/Server/PSGI.pm>)
- [security\.metacpan\.org](<https://security.metacpan.org/patches/N/Net-Server/2.018/CVE-2026-124295-r1.patch>)
