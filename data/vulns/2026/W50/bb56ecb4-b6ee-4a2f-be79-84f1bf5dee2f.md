---
{
  "uuid": "bb56ecb4-b6ee-4a2f-be79-84f1bf5dee2f",
  "ids": [
    "CVE-2026-149205",
    "GHSA-jqc8-qjfv-5m6r"
  ],
  "title": "numcodecs: Arbitrary code execution when decoding data with the Pickle codec",
  "summary": "### Summary The `numcodecs.pickles.Pickle` codec decodes data by calling `pickle.loads` on the input buffer. Deserializing untrusted pickle data can execute arbitrary code during decoding. Because the `Pickle` codec is registered by default and is selected from the codec id stored in array metadata, a maliciously crafted array can cause arbitrary code execution in the reading process the moment a chunk is read — the victim never has to choose the codec or call `pickle` themselves. ### Details `numcodecs` codecs are looked up by a string id. `get_codec({\"id\": \"pickle\"})` resolves to the `Pickle",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "PyPI",
      "name": "numcodecs",
      "vulnerableRange": ">= 0.17.0, < 0.17.1",
      "fixedVersion": "0.17.1"
    },
    {
      "ecosystem": "PyPI",
      "name": "numcodecs",
      "vulnerableRange": ">= 0.16.0, < 0.16.6",
      "fixedVersion": "0.16.6"
    },
    {
      "ecosystem": "PyPI",
      "name": "numcodecs",
      "vulnerableRange": ">= 0.1.0, < 0.15.2",
      "fixedVersion": "0.15.2"
    }
  ],
  "sources": [
    "nvd",
    "ghsa"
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
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-jqc8-qjfv-5m6r",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-jqc8-qjfv-5m6r"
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
  "updatedAt": "2026-12-21T22:57:06Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# numcodecs\: Arbitrary code execution when decoding data with the Pickle codec

- **ID**: CVE\-2026\-149205 / GHSA\-jqc8\-qjfv\-5m6r
- **危険度**: High（重要） (CVSS 8.8)
- **言語**: Python
- **パッケージ**: PyPI/numcodecs &gt;\= 0\.17\.0, &lt; 0\.17\.1 → 0\.17\.1, PyPI/numcodecs &gt;\= 0\.16\.0, &lt; 0\.16\.6 → 0\.16\.6, PyPI/numcodecs &gt;\= 0\.1\.0, &lt; 0\.15\.2 → 0\.15\.2
- **公開**: 2026-12-10

## 原文

\#\#\# Summary The \`numcodecs\.pickles\.Pickle\` codec decodes data by calling \`pickle\.loads\` on the input buffer\. Deserializing untrusted pickle data can execute arbitrary code during decoding\. Because the \`Pickle\` codec is registered by default and is selected from the codec id stored in array metadata, a maliciously crafted array can cause arbitrary code execution in the reading process the moment a chunk is read — the victim never has to choose the codec or call \`pickle\` themselves\. \#\#\# Details \`numcodecs\` codecs are looked up by a string id\. \`get\_codec\(\{"id"\: "pickle"\}\)\` resolves to the \`Pickle

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/zarr-developers/numcodecs/security/advisories/GHSA-jqc8-qjfv-5m6r>)
- [NVD CVE\-2026\-149205](<https://nvd.nist.gov/vuln/detail/CVE-2026-149205>)
- [GitHub Advisory GHSA\-jqc8\-qjfv\-5m6r](<https://github.com/advisories/GHSA-jqc8-qjfv-5m6r>)
- [修正 \(github\.com\)](<https://github.com/zarr-developers/numcodecs/commit/40c29ef2a886f74df10a5debe5db868c11432f4d>)
- [修正 \(github\.com\)](<https://github.com/zarr-developers/numcodecs/commit/54fc2744c5d08adcb1f987204d690d41dfc48785>)
- [修正 \(github\.com\)](<https://github.com/zarr-developers/numcodecs/commit/c00099581671a7bb5b8d7db6a90ade4d02212891>)
- [github\.com](<https://github.com/zarr-developers/numcodecs/blob/v0.17.0/src/numcodecs/__init__.py#L92-L94>)
- [github\.com](<https://github.com/zarr-developers/numcodecs/blob/v0.17.0/src/numcodecs/pickles.py#L41-L43>)
- [github\.com](<https://github.com/zarr-developers/numcodecs/releases/tag/v0.15.2>)
- [github\.com](<https://github.com/zarr-developers/numcodecs/releases/tag/v0.16.6>)
- [github\.com](<https://github.com/zarr-developers/numcodecs/releases/tag/v0.17.1>)
