---
{
  "uuid": "ea2d3a1b-aed7-4ccb-a2d7-530cde5ebff1",
  "ids": [
    "CVE-2026-144508"
  ],
  "title": "CPAN::InGit::Server versions from 0.006 before 0.011 for Perl allow unauthenticated clients to exhaust memory via letter-case variants of...",
  "summary": "CPAN::InGit::Server versions from 0.006 before 0.011 for Perl allow unauthenticated clients to exhaust memory via letter-case variants of a commit id in the tree cache.\n\nCPAN::InGit::Server is a Mojolicious controller that serves CPAN trees from a git repository.\n\nThe server caches one tree with its parsed package index per URL. A ~commit URL matches the commit id in any letter case, and the cache is keyed by the URL text, so each casing of one id adds an entry. The cache was meant to be a 20-entry LRU, but the check for Tree::RB::XS always fails, so no entry is ever evicted.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144508",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-144508"
    },
    {
      "kind": "reference",
      "url": "https://metacpan.org/release/NERDVANA/CPAN-InGit-0.011/changes",
      "host": "metacpan.org",
      "label": "metacpan.org"
    }
  ],
  "publishedAt": "2026-12-08T18:23:41.473Z",
  "updatedAt": "2026-12-09T20:23:59.170Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# CPAN\:\:InGit\:\:Server versions from 0\.006 before 0\.011 for Perl allow unauthenticated clients to exhaust memory via letter\-case variants of\.\.\.

- **ID**: CVE\-2026\-144508
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-08

## 原文

CPAN\:\:InGit\:\:Server versions from 0\.006 before 0\.011 for Perl allow unauthenticated clients to exhaust memory via letter\-case variants of a commit id in the tree cache\.
  
CPAN\:\:InGit\:\:Server is a Mojolicious controller that serves CPAN trees from a git repository\.
  
The server caches one tree with its parsed package index per URL\. A \~commit URL matches the commit id in any letter case, and the cache is keyed by the URL text, so each casing of one id adds an entry\. The cache was meant to be a 20\-entry LRU, but the check for Tree\:\:RB\:\:XS always fails, so no entry is ever evicted\.

## リンク

- [NVD CVE\-2026\-144508](<https://nvd.nist.gov/vuln/detail/CVE-2026-144508>)
- [metacpan\.org](<https://metacpan.org/release/NERDVANA/CPAN-InGit-0.011/changes>)
