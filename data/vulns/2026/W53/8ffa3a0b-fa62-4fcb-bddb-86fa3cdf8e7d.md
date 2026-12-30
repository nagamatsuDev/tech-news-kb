---
{
  "uuid": "8ffa3a0b-fa62-4fcb-bddb-86fa3cdf8e7d",
  "ids": [
    "CVE-2026-162155"
  ],
  "title": "BentoML 1.4.31 and 1.4.36 through 1.4.40 contains a Dockerfile instruction injection vulnerability in the base_v2.j2 template, which rend...",
  "summary": "BentoML 1.4.31 and 1.4.36 through 1.4.40 contains a Dockerfile instruction injection vulnerability in the base_v2.j2 template, which renders image.build_include entries without newline filtering. Attackers can distribute crafted Bento archives with newline-injected RUN instructions that execute during docker build after bentoml import and containerize, exposing build secrets and poisoning images.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.8,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "url": "https://github.com/bentoml/BentoML/security/advisories/GHSA-78f9-r8mh-4xm2",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162155",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162155"
    },
    {
      "kind": "reference",
      "url": "https://github.com/bentoml/BentoML/blob/v1.4.40/src/bentoml/_internal/bento/bento.py#L866-L873",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/bentoml/BentoML/blob/v1.4.40/src/bentoml/_internal/container/frontend/dockerfile/templates/base_v2.j2#L95-L96",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/bentoml-1.4.31-and-1.4.36-through-1.4.40-dockerfile-instruction-injection-via-build-include",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-29T22:19:34.960Z",
  "updatedAt": "2026-12-29T23:18:17.943Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# BentoML 1\.4\.31 and 1\.4\.36 through 1\.4\.40 contains a Dockerfile instruction injection vulnerability in the base\_v2\.j2 template, which rend\.\.\.

- **ID**: CVE\-2026\-162155
- **危険度**: High（重要） (CVSS 7.8)
- **公開**: 2026-12-29

## 原文

BentoML 1\.4\.31 and 1\.4\.36 through 1\.4\.40 contains a Dockerfile instruction injection vulnerability in the base\_v2\.j2 template, which renders image\.build\_include entries without newline filtering\. Attackers can distribute crafted Bento archives with newline\-injected RUN instructions that execute during docker build after bentoml import and containerize, exposing build secrets and poisoning images\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/bentoml/BentoML/security/advisories/GHSA-78f9-r8mh-4xm2>)
- [NVD CVE\-2026\-162155](<https://nvd.nist.gov/vuln/detail/CVE-2026-162155>)
- [github\.com](<https://github.com/bentoml/BentoML/blob/v1.4.40/src/bentoml/_internal/bento/bento.py#L866-L873>)
- [github\.com](<https://github.com/bentoml/BentoML/blob/v1.4.40/src/bentoml/_internal/container/frontend/dockerfile/templates/base_v2.j2#L95-L96>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/bentoml-1.4.31-and-1.4.36-through-1.4.40-dockerfile-instruction-injection-via-build-include>)
