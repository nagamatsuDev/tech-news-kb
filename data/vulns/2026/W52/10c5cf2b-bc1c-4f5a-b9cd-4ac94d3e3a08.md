---
{
  "uuid": "10c5cf2b-bc1c-4f5a-b9cd-4ac94d3e3a08",
  "ids": [
    "CVE-2026-145573",
    "GHSA-8g3h-c45c-7pg3"
  ],
  "title": "ultrajson leaks objects returned by a recursive `default` handler",
  "summary": "### Summary ultrajson leaks one reference on every failed `ujson.dumps()`/`ujson.dump()`/`ujson.encode()` call if it uses a `default=` handler and that handler recursively returns an unserializable object until ultrajson's recursion limit kicks in. ### Details ultrajson's serialisation functions take an optional `default()` function to convert non-serialisable types into serialisable ones. This function may return a non-serialisable type which will be fed back into `default()` until either a serialisable object is returned or a maximum depth of 3 is reached, at which point a TypeError is raise",
  "translation": "none",
  "severity": "low",
  "cvssScore": 3.7,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:L",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "PyPI",
      "name": "ultrajson",
      "vulnerableRange": ">= 4.2.0, < 6.0.0",
      "fixedVersion": "6.0.0"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/ultrajson/ultrajson/security/advisories/GHSA-8g3h-c45c-7pg3",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145573",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-145573"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-8g3h-c45c-7pg3",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-8g3h-c45c-7pg3"
    },
    {
      "kind": "patch",
      "url": "https://github.com/ultrajson/ultrajson/commit/12492c2deb0e60ac66da40dc15f06ba967ed3e0a",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ultrajson/ultrajson/blob/5.13.0/src/ujson/python/objToJSON.c#L543-L590",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ultrajson/ultrajson/releases/tag/6.0.0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/ultrajson-4.2.0-before-6.0.0-memory-leak-via-ujson-dumps-default-handler",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-21T22:56:07Z",
  "updatedAt": "2026-12-21T22:56:58Z",
  "firstSeenAt": "2026-12-22T03:40:25.067Z",
  "week": "2026-W52"
}
---

# ultrajson leaks objects returned by a recursive \`default\` handler

- **ID**: CVE\-2026\-145573 / GHSA\-8g3h\-c45c\-7pg3
- **危険度**: Low（注意） (CVSS 3.7)
- **言語**: Python
- **パッケージ**: PyPI/ultrajson &gt;\= 4\.2\.0, &lt; 6\.0\.0 → 6\.0\.0
- **公開**: 2026-12-21

## 原文

\#\#\# Summary ultrajson leaks one reference on every failed \`ujson\.dumps\(\)\`/\`ujson\.dump\(\)\`/\`ujson\.encode\(\)\` call if it uses a \`default\=\` handler and that handler recursively returns an unserializable object until ultrajson's recursion limit kicks in\. \#\#\# Details ultrajson's serialisation functions take an optional \`default\(\)\` function to convert non\-serialisable types into serialisable ones\. This function may return a non\-serialisable type which will be fed back into \`default\(\)\` until either a serialisable object is returned or a maximum depth of 3 is reached, at which point a TypeError is raise

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/ultrajson/ultrajson/security/advisories/GHSA-8g3h-c45c-7pg3>)
- [NVD CVE\-2026\-145573](<https://nvd.nist.gov/vuln/detail/CVE-2026-145573>)
- [GitHub Advisory GHSA\-8g3h\-c45c\-7pg3](<https://github.com/advisories/GHSA-8g3h-c45c-7pg3>)
- [修正 \(github\.com\)](<https://github.com/ultrajson/ultrajson/commit/12492c2deb0e60ac66da40dc15f06ba967ed3e0a>)
- [github\.com](<https://github.com/ultrajson/ultrajson/blob/5.13.0/src/ujson/python/objToJSON.c#L543-L590>)
- [github\.com](<https://github.com/ultrajson/ultrajson/releases/tag/6.0.0>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/ultrajson-4.2.0-before-6.0.0-memory-leak-via-ujson-dumps-default-handler>)
