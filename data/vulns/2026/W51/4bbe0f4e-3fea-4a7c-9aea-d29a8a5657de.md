---
{
  "uuid": "4bbe0f4e-3fea-4a7c-9aea-d29a8a5657de",
  "ids": [
    "CVE-2026-151078"
  ],
  "title": "Clone versions before 0.53 for Perl give new data a stale clone when a tied FETCH frees data already cloned and the new data reuses its a...",
  "summary": "Clone versions before 0.53 for Perl give new data a stale clone when a tied FETCH frees data already cloned and the new data reuses its address.\n\nClone recursively copies Perl data structures.\n\nclone records each copied source by its address and holds a reference to the copy but not to the source. If perl code run during the clone, such as a tied FETCH, frees a recorded source, data allocated later at the same address is given the earlier clone.\n\nThe clone can hold another record's data, or a value of another type where the source has a hash or scalar. A FETCH that frees a container clone is still walking may also cause reads of freed memory.",
  "titleJa": "Perl用のクローンバージョン0.53より前のものは、FETCHがすでにクローンされたデータを取り出して、そのデータを再利用した。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151078",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151078"
    },
    {
      "kind": "patch",
      "url": "https://github.com/cpan-authors/Clone/commit/6c161f28dc6042f53ca70f51c9322e19d2c94bf9.patch",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/cpan-authors/Clone/commit/ed7b74102f606615c73b88f53c90f466caa839d0.patch",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://metacpan.org/release/ATOOMIC/Clone-0.53/changes",
      "host": "metacpan.org",
      "label": "metacpan.org"
    }
  ],
  "publishedAt": "2026-12-16T23:17:48.070Z",
  "updatedAt": "2026-12-18T18:19:04.803Z",
  "firstSeenAt": "2026-12-19T01:52:55.936Z",
  "week": "2026-W51"
}
---

# Perl用のクローンバージョン0\.53より前のものは、FETCHがすでにクローンされたデータを取り出して、そのデータを再利用した。

- **ID**: CVE\-2026\-151078
- **危険度**: Critical（緊急） (CVSS 9.1)
- **公開**: 2026-12-16

## 原文

Clone versions before 0\.53 for Perl give new data a stale clone when a tied FETCH frees data already cloned and the new data reuses its address\.
  
Clone recursively copies Perl data structures\.
  
clone records each copied source by its address and holds a reference to the copy but not to the source\. If perl code run during the clone, such as a tied FETCH, frees a recorded source, data allocated later at the same address is given the earlier clone\.
  
The clone can hold another record's data, or a value of another type where the source has a hash or scalar\. A FETCH that frees a container clone is still walking may also cause reads of freed memory\.

## リンク

- [NVD CVE\-2026\-151078](<https://nvd.nist.gov/vuln/detail/CVE-2026-151078>)
- [修正 \(github\.com\)](<https://github.com/cpan-authors/Clone/commit/6c161f28dc6042f53ca70f51c9322e19d2c94bf9.patch>)
- [修正 \(github\.com\)](<https://github.com/cpan-authors/Clone/commit/ed7b74102f606615c73b88f53c90f466caa839d0.patch>)
- [metacpan\.org](<https://metacpan.org/release/ATOOMIC/Clone-0.53/changes>)
