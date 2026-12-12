---
{
  "uuid": "bb56ecb4-b6ee-4a2f-be79-84f1bf5dee2f",
  "ids": [
    "CVE-2026-149205"
  ],
  "title": "numcodecs 0.1.0 before 0.15.2, 0.16.0 before 0.16.6, and 0.17.0 before 0.17.1 contains a deserialization of untrusted data vulnerability ...",
  "summary": "numcodecs 0.1.0 before 0.15.2, 0.16.0 before 0.16.6, and 0.17.0 before 0.17.1 contains a deserialization of untrusted data vulnerability in Pickle.decode that passes chunk bytes directly to pickle.loads. Attackers can publish arrays whose metadata, such as a Zarr v2 .zarray file, names the default-registered pickle codec with malicious chunk data to execute code when victims read them.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "url": "https://github.com/zarr-developers/numcodecs/security/advisories/GHSA-jqc8-qjfv-5m6r",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149205",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149205"
    },
    {
      "kind": "patch",
      "url": "https://github.com/zarr-developers/numcodecs/commit/40c29ef2a886f74df10a5debe5db868c11432f4d",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/zarr-developers/numcodecs/commit/54fc2744c5d08adcb1f987204d690d41dfc48785",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/zarr-developers/numcodecs/commit/c00099581671a7bb5b8d7db6a90ade4d02212891",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/zarr-developers/numcodecs/blob/v0.17.0/src/numcodecs/__init__.py#L92-L94",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/zarr-developers/numcodecs/blob/v0.17.0/src/numcodecs/pickles.py#L41-L43",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/zarr-developers/numcodecs/releases/tag/v0.15.2",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/zarr-developers/numcodecs/releases/tag/v0.16.6",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/zarr-developers/numcodecs/releases/tag/v0.17.1",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-10T02:17:32.747Z",
  "updatedAt": "2026-12-11T21:18:47.267Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# numcodecs 0\.1\.0 before 0\.15\.2, 0\.16\.0 before 0\.16\.6, and 0\.17\.0 before 0\.17\.1 contains a deserialization of untrusted data vulnerability \.\.\.

- **ID**: CVE\-2026\-149205
- **危険度**: High（重要） (CVSS 8.8)
- **公開**: 2026-12-10

## 原文

numcodecs 0\.1\.0 before 0\.15\.2, 0\.16\.0 before 0\.16\.6, and 0\.17\.0 before 0\.17\.1 contains a deserialization of untrusted data vulnerability in Pickle\.decode that passes chunk bytes directly to pickle\.loads\. Attackers can publish arrays whose metadata, such as a Zarr v2 \.zarray file, names the default\-registered pickle codec with malicious chunk data to execute code when victims read them\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/zarr-developers/numcodecs/security/advisories/GHSA-jqc8-qjfv-5m6r>)
- [NVD CVE\-2026\-149205](<https://nvd.nist.gov/vuln/detail/CVE-2026-149205>)
- [修正 \(github\.com\)](<https://github.com/zarr-developers/numcodecs/commit/40c29ef2a886f74df10a5debe5db868c11432f4d>)
- [修正 \(github\.com\)](<https://github.com/zarr-developers/numcodecs/commit/54fc2744c5d08adcb1f987204d690d41dfc48785>)
- [修正 \(github\.com\)](<https://github.com/zarr-developers/numcodecs/commit/c00099581671a7bb5b8d7db6a90ade4d02212891>)
- [github\.com](<https://github.com/zarr-developers/numcodecs/blob/v0.17.0/src/numcodecs/__init__.py#L92-L94>)
- [github\.com](<https://github.com/zarr-developers/numcodecs/blob/v0.17.0/src/numcodecs/pickles.py#L41-L43>)
- [github\.com](<https://github.com/zarr-developers/numcodecs/releases/tag/v0.15.2>)
- [github\.com](<https://github.com/zarr-developers/numcodecs/releases/tag/v0.16.6>)
- [github\.com](<https://github.com/zarr-developers/numcodecs/releases/tag/v0.17.1>)
