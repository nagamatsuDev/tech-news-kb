---
{
  "uuid": "c6dae4af-80a2-408f-bfaa-efcff74610f7",
  "ids": [
    "CVE-2026-142636",
    "GHSA-vfxr-r8f8-gfmp"
  ],
  "title": "Laravel: Sanctum guard can resolve the lowest-ID user when evaluated inside an eager-loaded Eloquent relation definition",
  "summary": "### Impact When an authenticated user is first resolved while Eloquent is initializing an eager-loaded relation, Eloquent's relation constraints are temporarily disabled. A lazy key-constrained lookup made during that window, such as Sanctum's token owner lookup, runs without its key restriction. The guard can then return the lowest-ID user (often an administrator) instead of the token's owner. This affects applications that call the guard inside a relation definition used with eager loading, for example in optional-authentication routes. A low-privilege token could then read that user's data,",
  "translation": "none",
  "severity": "medium",
  "cvssScore": 6.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:N",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "Packagist",
      "name": "laravel/framework",
      "vulnerableRange": "< 12.73.0",
      "fixedVersion": "12.73.0"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/laravel/framework/security/advisories/GHSA-vfxr-r8f8-gfmp",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142636",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142636"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-vfxr-r8f8-gfmp",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-vfxr-r8f8-gfmp"
    },
    {
      "kind": "patch",
      "url": "https://github.com/laravel/framework/pull/62483",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/laravel/framework/commit/6ea0fda8128e36e912e7fde755dac345bde9f5f7",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/laravel/framework/releases/tag/v12.73.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-03T18:08:58Z",
  "updatedAt": "2026-12-03T18:09:01Z",
  "firstSeenAt": "2026-12-03T21:58:32.658Z",
  "week": "2026-W49"
}
---

# Laravel\: Sanctum guard can resolve the lowest\-ID user when evaluated inside an eager\-loaded Eloquent relation definition

- **ID**: CVE\-2026\-142636 / GHSA\-vfxr\-r8f8\-gfmp
- **危険度**: Medium（警告） (CVSS 6.8)
- **言語**: PHP
- **パッケージ**: Packagist/laravel/framework &lt; 12\.73\.0 → 12\.73\.0
- **公開**: 2026-12-03

## 原文

\#\#\# Impact When an authenticated user is first resolved while Eloquent is initializing an eager\-loaded relation, Eloquent's relation constraints are temporarily disabled\. A lazy key\-constrained lookup made during that window, such as Sanctum's token owner lookup, runs without its key restriction\. The guard can then return the lowest\-ID user \(often an administrator\) instead of the token's owner\. This affects applications that call the guard inside a relation definition used with eager loading, for example in optional\-authentication routes\. A low\-privilege token could then read that user's data,

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/laravel/framework/security/advisories/GHSA-vfxr-r8f8-gfmp>)
- [NVD CVE\-2026\-142636](<https://nvd.nist.gov/vuln/detail/CVE-2026-142636>)
- [GitHub Advisory GHSA\-vfxr\-r8f8\-gfmp](<https://github.com/advisories/GHSA-vfxr-r8f8-gfmp>)
- [修正 \(github\.com\)](<https://github.com/laravel/framework/pull/62483>)
- [修正 \(github\.com\)](<https://github.com/laravel/framework/commit/6ea0fda8128e36e912e7fde755dac345bde9f5f7>)
- [github\.com](<https://github.com/laravel/framework/releases/tag/v12.73.0>)
