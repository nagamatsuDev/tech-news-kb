---
{
  "uuid": "eedbcbaf-3324-4e5e-8d76-fe2603ffbce9",
  "ids": [
    "CVE-2026-111186",
    "GHSA-gxwc-9pfr-x84p"
  ],
  "title": "orjson: Heap buffer overflow in orjson.dumps() when serializing strings followed by numbers",
  "summary": "Affects orjson 3.12.0 and 3.13.0. The default compact serializer reserves output space for a Python list or tuple before writing its elements. Encoded strings can consume the space reserved for subsequent numbers, which the serializer writes without rechecking the remaining capacity in release builds. An attacker who can cause a service to serialize a crafted list of strings followed by numbers with orjson.dumps() can trigger a heap buffer overflow. The overflow can crash the process or disclose data from an earlier request in the returned JSON. With a suitable heap layout, subsequent use of a",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.4,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "PyPI",
      "name": "orjson",
      "vulnerableRange": ">= 3.12.0, <= 3.13.0"
    }
  ],
  "sources": [
    "nvd",
    "ghsa"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-111186",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-111186"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-gxwc-9pfr-x84p",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-gxwc-9pfr-x84p"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ijl/orjson/blob/6737895a1a4e3e26df0569a40147893a786f9a58/src/serialize/writer/container.rs#L150-L170",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ijl/orjson/blob/bd00937c5c46ab20eb5d7fe1cfc034b906c4578f/src/serialize/writer/num.rs#L76-L86",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson",
      "host": "blog.trailofbits.com",
      "label": "blog.trailofbits.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/pypa/advisory-database/tree/main/vulns/orjson/PYSEC-2026-4404.yaml",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://osv.dev/vulnerability/CVE-2026-111186",
      "host": "osv.dev",
      "label": "osv.dev"
    }
  ],
  "publishedAt": "2026-12-10T13:17:41.950Z",
  "updatedAt": "2026-12-22T00:23:25Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W50"
}
---

# orjson\: Heap buffer overflow in orjson\.dumps\(\) when serializing strings followed by numbers

- **ID**: CVE\-2026\-111186 / GHSA\-gxwc\-9pfr\-x84p
- **危険度**: High（重要） (CVSS 8.4)
- **言語**: Python
- **パッケージ**: PyPI/orjson &gt;\= 3\.12\.0, &lt;\= 3\.13\.0
- **公開**: 2026-12-10

## 原文

Affects orjson 3\.12\.0 and 3\.13\.0\. The default compact serializer reserves output space for a Python list or tuple before writing its elements\. Encoded strings can consume the space reserved for subsequent numbers, which the serializer writes without rechecking the remaining capacity in release builds\. An attacker who can cause a service to serialize a crafted list of strings followed by numbers with orjson\.dumps\(\) can trigger a heap buffer overflow\. The overflow can crash the process or disclose data from an earlier request in the returned JSON\. With a suitable heap layout, subsequent use of a

## リンク

- [NVD CVE\-2026\-111186](<https://nvd.nist.gov/vuln/detail/CVE-2026-111186>)
- [GitHub Advisory GHSA\-gxwc\-9pfr\-x84p](<https://github.com/advisories/GHSA-gxwc-9pfr-x84p>)
- [github\.com](<https://github.com/ijl/orjson/blob/6737895a1a4e3e26df0569a40147893a786f9a58/src/serialize/writer/container.rs#L150-L170>)
- [github\.com](<https://github.com/ijl/orjson/blob/bd00937c5c46ab20eb5d7fe1cfc034b906c4578f/src/serialize/writer/num.rs#L76-L86>)
- [blog\.trailofbits\.com](<https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson>)
- [github\.com](<https://github.com/pypa/advisory-database/tree/main/vulns/orjson/PYSEC-2026-4404.yaml>)
- [osv\.dev](<https://osv.dev/vulnerability/CVE-2026-111186>)
