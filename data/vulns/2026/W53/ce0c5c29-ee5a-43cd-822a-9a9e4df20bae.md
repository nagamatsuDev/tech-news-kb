---
{
  "uuid": "ce0c5c29-ee5a-43cd-822a-9a9e4df20bae",
  "ids": [
    "CVE-2026-160278"
  ],
  "title": "Mojo::DOM versions from 9.51 before 9.56 for Perl allow CPU exhaustion via HTML with many CDATA sections, processing instructions or DOCT...",
  "summary": "Mojo::DOM versions from 9.51 before 9.56 for Perl allow CPU exhaustion via HTML with many CDATA sections, processing instructions or DOCTYPE declarations.\n\nMojo::DOM is an HTML and XML DOM parser with CSS selectors.\n\nIn HTML mode each of these tokens is matched up to its long terminator, such as \"]]>\", and then cut at the first \">\". Parsing resumes after that \">\", so with one terminator at the end of the document every token scans the rest of it again. Parse time is quadratic in the size of the document.\n\nAn attacker who supplies HTML to an application that parses it can block the process for a long time with a small document.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160278",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160278"
    },
    {
      "kind": "patch",
      "url": "https://github.com/mojolicious/mojo/commit/139a8bdb2bc06bb6b757dd86af85d0814bb28019.patch",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://metacpan.org/release/SRI/Mojolicious-9.56/changes",
      "host": "metacpan.org",
      "label": "metacpan.org"
    }
  ],
  "publishedAt": "2026-12-30T01:18:07.627Z",
  "updatedAt": "2026-12-30T19:18:15.390Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# Mojo\:\:DOM versions from 9\.51 before 9\.56 for Perl allow CPU exhaustion via HTML with many CDATA sections, processing instructions or DOCT\.\.\.

- **ID**: CVE\-2026\-160278
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-30

## 原文

Mojo\:\:DOM versions from 9\.51 before 9\.56 for Perl allow CPU exhaustion via HTML with many CDATA sections, processing instructions or DOCTYPE declarations\.
  
Mojo\:\:DOM is an HTML and XML DOM parser with CSS selectors\.
  
In HTML mode each of these tokens is matched up to its long terminator, such as "\]\]&gt;", and then cut at the first "&gt;"\. Parsing resumes after that "&gt;", so with one terminator at the end of the document every token scans the rest of it again\. Parse time is quadratic in the size of the document\.
  
An attacker who supplies HTML to an application that parses it can block the process for a long time with a small document\.

## リンク

- [NVD CVE\-2026\-160278](<https://nvd.nist.gov/vuln/detail/CVE-2026-160278>)
- [修正 \(github\.com\)](<https://github.com/mojolicious/mojo/commit/139a8bdb2bc06bb6b757dd86af85d0814bb28019.patch>)
- [metacpan\.org](<https://metacpan.org/release/SRI/Mojolicious-9.56/changes>)
