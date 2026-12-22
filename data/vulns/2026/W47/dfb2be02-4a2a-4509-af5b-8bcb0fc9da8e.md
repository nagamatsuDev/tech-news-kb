---
{
  "uuid": "dfb2be02-4a2a-4509-af5b-8bcb0fc9da8e",
  "ids": [
    "CVE-2026-134164",
    "GHSA-gvwc-5hr5-44p8"
  ],
  "title": "probe-image-size EXIF sub-IFD fan-out blocks the event loop (9.6 KB JPEG, 23 s)",
  "summary": "Found with AploSec and confirmed by execution. ## Summary A 9.6 KB JPEG whose EXIF IFD points back at itself through many sub-IFD tags makes `probe.sync` block the event loop for about 23 seconds. The cost grows about 15x each time the entry count doubles. The same code runs for `probe(stream)` and `probe(url)`. ## Affected versions - probe-image-size 7.4.0 (npm latest, published 2026-08-15). Default-branch HEAD 64565c3c (\"7.4.0 released\") is identical to the release, and it is still the latest commit and version as of 2026-10-22. - Also present, unchanged, in 7.3.0 (same timings). This is not",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
  "os": [],
  "languages": [
    "JavaScript/TypeScript"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "npm",
      "name": "probe-image-size",
      "vulnerableRange": "<= 7.4.0",
      "fixedVersion": "7.5.0"
    }
  ],
  "sources": [
    "nvd",
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/nodeca/probe-image-size/security/advisories/GHSA-gvwc-5hr5-44p8",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134164",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-134164"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-gvwc-5hr5-44p8",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-gvwc-5hr5-44p8"
    },
    {
      "kind": "patch",
      "url": "https://github.com/nodeca/probe-image-size/commit/d91678eaff2aad93f7b05bc5212b75856164ec7a",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/nodeca/probe-image-size/blob/64565c3c8b4b69655426cdfce250e6a93455c9da/lib/exif_utils.js#L210-L216",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/nodeca/probe-image-size/releases/tag/7.5.0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/probe-image-size-before-7.5.0-denial-of-service-via-exif-sub-ifd-traversal",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-11-20T23:16:58.120Z",
  "updatedAt": "2026-12-21T22:54:36Z",
  "firstSeenAt": "2026-11-24T09:50:50.375Z",
  "week": "2026-W47"
}
---

# probe\-image\-size EXIF sub\-IFD fan\-out blocks the event loop \(9\.6 KB JPEG, 23 s\)

- **ID**: CVE\-2026\-134164 / GHSA\-gvwc\-5hr5\-44p8
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: JavaScript/TypeScript
- **パッケージ**: npm/probe\-image\-size &lt;\= 7\.4\.0 → 7\.5\.0
- **公開**: 2026-11-20

## 原文

Found with AploSec and confirmed by execution\. \#\# Summary A 9\.6 KB JPEG whose EXIF IFD points back at itself through many sub\-IFD tags makes \`probe\.sync\` block the event loop for about 23 seconds\. The cost grows about 15x each time the entry count doubles\. The same code runs for \`probe\(stream\)\` and \`probe\(url\)\`\. \#\# Affected versions \- probe\-image\-size 7\.4\.0 \(npm latest, published 2026\-08\-15\)\. Default\-branch HEAD 64565c3c \("7\.4\.0 released"\) is identical to the release, and it is still the latest commit and version as of 2026\-10\-22\. \- Also present, unchanged, in 7\.3\.0 \(same timings\)\. This is not

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/nodeca/probe-image-size/security/advisories/GHSA-gvwc-5hr5-44p8>)
- [NVD CVE\-2026\-134164](<https://nvd.nist.gov/vuln/detail/CVE-2026-134164>)
- [GitHub Advisory GHSA\-gvwc\-5hr5\-44p8](<https://github.com/advisories/GHSA-gvwc-5hr5-44p8>)
- [修正 \(github\.com\)](<https://github.com/nodeca/probe-image-size/commit/d91678eaff2aad93f7b05bc5212b75856164ec7a>)
- [github\.com](<https://github.com/nodeca/probe-image-size/blob/64565c3c8b4b69655426cdfce250e6a93455c9da/lib/exif_utils.js#L210-L216>)
- [github\.com](<https://github.com/nodeca/probe-image-size/releases/tag/7.5.0>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/probe-image-size-before-7.5.0-denial-of-service-via-exif-sub-ifd-traversal>)
