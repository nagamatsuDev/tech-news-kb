---
{
  "uuid": "dd89f99f-8bf6-4b1d-9ccb-5ddfee36f0f4",
  "ids": [
    "CVE-2026-144474"
  ],
  "title": "Knot Resolver 6.0.9 before 6.5.1 contains a loop with unreachable exit condition in validate_keyset() in lib/layer/validate.c, where the ...",
  "summary": "Knot Resolver 6.0.9 before 6.5.1 contains a loop with unreachable exit condition in validate_keyset() in lib/layer/validate.c, where the loop that classifies a failed DNSKEY validation for extended DNS errors iterates over the zone cut's DNSKEY RRset with an 8-bit counter although the record count is 16-bit. Remote attackers who control the authoritative server of a signed delegation and can cause the resolver to look up a name in it can return more than 255 DNSKEY records with a bogus signature, so that the counter wraps and the loop walks past the end of the RRset, crashing or hanging the kresd worker.",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144474",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-144474"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.nic.cz/knot/knot-resolver",
      "host": "gitlab.nic.cz",
      "label": "gitlab.nic.cz"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.nic.cz/knot/knot-resolver/-/commit/edf0468b2866376ebb1b847efe2c23d9edd313bc",
      "host": "gitlab.nic.cz",
      "label": "gitlab.nic.cz"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.nic.cz/knot/knot-resolver/-/releases/v6.5.1",
      "host": "gitlab.nic.cz",
      "label": "gitlab.nic.cz"
    },
    {
      "kind": "reference",
      "url": "https://www.knot-resolver.cz/2026-10-22-knot-resolver-6.5.1.html",
      "host": "www.knot-resolver.cz",
      "label": "www.knot-resolver.cz"
    }
  ],
  "publishedAt": "2026-12-04T00:19:15.687Z",
  "updatedAt": "2026-12-08T22:19:35.390Z",
  "firstSeenAt": "2026-12-04T11:25:46.745Z",
  "week": "2026-W49"
}
---

# Knot Resolver 6\.0\.9 before 6\.5\.1 contains a loop with unreachable exit condition in validate\_keyset\(\) in lib/layer/validate\.c, where the \.\.\.

- **ID**: CVE\-2026\-144474
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-04

## 原文

Knot Resolver 6\.0\.9 before 6\.5\.1 contains a loop with unreachable exit condition in validate\_keyset\(\) in lib/layer/validate\.c, where the loop that classifies a failed DNSKEY validation for extended DNS errors iterates over the zone cut's DNSKEY RRset with an 8\-bit counter although the record count is 16\-bit\. Remote attackers who control the authoritative server of a signed delegation and can cause the resolver to look up a name in it can return more than 255 DNSKEY records with a bogus signature, so that the counter wraps and the loop walks past the end of the RRset, crashing or hanging the kresd worker\.

## リンク

- [NVD CVE\-2026\-144474](<https://nvd.nist.gov/vuln/detail/CVE-2026-144474>)
- [gitlab\.nic\.cz](<https://gitlab.nic.cz/knot/knot-resolver>)
- [gitlab\.nic\.cz](<https://gitlab.nic.cz/knot/knot-resolver/-/commit/edf0468b2866376ebb1b847efe2c23d9edd313bc>)
- [gitlab\.nic\.cz](<https://gitlab.nic.cz/knot/knot-resolver/-/releases/v6.5.1>)
- [www\.knot\-resolver\.cz](<https://www.knot-resolver.cz/2026-10-22-knot-resolver-6.5.1.html>)
