---
{
  "uuid": "e7df6790-d5c6-42df-bbce-ca3b95c5feca",
  "ids": [
    "CVE-2026-155612"
  ],
  "title": "Template::Directive versions before 3.107 for Perl loop forever when NEXT inside TRY or CATCH skips the last FOREACH item.",
  "summary": "Template::Directive versions before 3.107 for Perl loop forever when NEXT inside TRY or CATCH skips the last FOREACH item.\n\nTemplate::Directive generates the Perl code for template directives.\n\nThe generated FOREACH loop ends when its error variable holds the end-of-list status that NEXT fetches from the iterator. TRY and anonymous BLOCK declare their own variable of the same name, so a NEXT inside them stores that status where the loop never sees it. On the last item the body runs again with an undefined item, and FOREACH has no iteration limit.\n\nA remote user who makes the last item take such a NEXT, for example with a date that fails to format, can hold the rendering process in an endless loop.",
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
      "kind": "vendor",
      "url": "https://github.com/cpan-authors/Template2/security/advisories/GHSA-qc69-f5q8-7fq5",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-155612",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-155612"
    },
    {
      "kind": "patch",
      "url": "https://github.com/cpan-authors/Template2/commit/55436e0425678f028976b9bd7317be15b87a580d.patch",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://metacpan.org/release/ATOOMIC/Template-Toolkit-3.107/changes",
      "host": "metacpan.org",
      "label": "metacpan.org"
    }
  ],
  "publishedAt": "2026-12-28T22:19:25.800Z",
  "updatedAt": "2026-12-29T21:18:43.153Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# Template\:\:Directive versions before 3\.107 for Perl loop forever when NEXT inside TRY or CATCH skips the last FOREACH item\.

- **ID**: CVE\-2026\-155612
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-28

## 原文

Template\:\:Directive versions before 3\.107 for Perl loop forever when NEXT inside TRY or CATCH skips the last FOREACH item\.
  
Template\:\:Directive generates the Perl code for template directives\.
  
The generated FOREACH loop ends when its error variable holds the end\-of\-list status that NEXT fetches from the iterator\. TRY and anonymous BLOCK declare their own variable of the same name, so a NEXT inside them stores that status where the loop never sees it\. On the last item the body runs again with an undefined item, and FOREACH has no iteration limit\.
  
A remote user who makes the last item take such a NEXT, for example with a date that fails to format, can hold the rendering process in an endless loop\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/cpan-authors/Template2/security/advisories/GHSA-qc69-f5q8-7fq5>)
- [NVD CVE\-2026\-155612](<https://nvd.nist.gov/vuln/detail/CVE-2026-155612>)
- [修正 \(github\.com\)](<https://github.com/cpan-authors/Template2/commit/55436e0425678f028976b9bd7317be15b87a580d.patch>)
- [metacpan\.org](<https://metacpan.org/release/ATOOMIC/Template-Toolkit-3.107/changes>)
