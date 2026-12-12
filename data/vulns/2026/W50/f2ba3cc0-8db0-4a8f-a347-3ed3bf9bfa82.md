---
{
  "uuid": "f2ba3cc0-8db0-4a8f-a347-3ed3bf9bfa82",
  "ids": [
    "CVE-2026-130175",
    "GHSA-8hq6-r8cw-gqwh"
  ],
  "title": "Snipe-IT: FMCS tenant isolation bypass for company-less users — regression of GHSA-jqgw-vpjc-86fc via Company::isCurrentUserHasAccess()",
  "summary": "### Summary An authorization regression introduced in v8.7.0 allows any active user with **no company membership** (empty `company_user` pivot) to pass the canonical FMCS instance-authorization gate `Company::isCurrentUserHasAccess()` for targets belonging to **any other company**, while identically-permissioned company-scoped users are correctly denied. This functionally resurrects GHSA-jqgw-vpjc-86fc (cross-company checkout-acceptance delete + reminder emails), because that fix delegates its decision to exactly this gate. Exploitable on default settings (FMCS on, `null_company_is_floater` =",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:N/I:H/A:L",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "Packagist",
      "name": "snipe/snipe-it",
      "vulnerableRange": ">= 8.7.0, < 8.8.0",
      "fixedVersion": "8.8.0"
    }
  ],
  "sources": [
    "nvd",
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/grokability/snipe-it/security/advisories/GHSA-8hq6-r8cw-gqwh",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-130175",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-130175"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-8hq6-r8cw-gqwh",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-8hq6-r8cw-gqwh"
    },
    {
      "kind": "patch",
      "url": "https://github.com/grokability/snipe-it/commit/397de5a5e884c4d881592af24b2d0ec9a477ee5e",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/grokability/snipe-it/releases/tag/v8.8.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-09T20:23:34.937Z",
  "updatedAt": "2026-12-12T00:23:24Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# Snipe\-IT\: FMCS tenant isolation bypass for company\-less users — regression of GHSA\-jqgw\-vpjc\-86fc via Company\:\:isCurrentUserHasAccess\(\)

- **ID**: CVE\-2026\-130175 / GHSA\-8hq6\-r8cw\-gqwh
- **危険度**: High（重要） (CVSS 8.5)
- **言語**: PHP
- **パッケージ**: Packagist/snipe/snipe\-it &gt;\= 8\.7\.0, &lt; 8\.8\.0 → 8\.8\.0
- **公開**: 2026-12-09

## 原文

\#\#\# Summary An authorization regression introduced in v8\.7\.0 allows any active user with \*\*no company membership\*\* \(empty \`company\_user\` pivot\) to pass the canonical FMCS instance\-authorization gate \`Company\:\:isCurrentUserHasAccess\(\)\` for targets belonging to \*\*any other company\*\*, while identically\-permissioned company\-scoped users are correctly denied\. This functionally resurrects GHSA\-jqgw\-vpjc\-86fc \(cross\-company checkout\-acceptance delete \+ reminder emails\), because that fix delegates its decision to exactly this gate\. Exploitable on default settings \(FMCS on, \`null\_company\_is\_floater\` \=

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/grokability/snipe-it/security/advisories/GHSA-8hq6-r8cw-gqwh>)
- [NVD CVE\-2026\-130175](<https://nvd.nist.gov/vuln/detail/CVE-2026-130175>)
- [GitHub Advisory GHSA\-8hq6\-r8cw\-gqwh](<https://github.com/advisories/GHSA-8hq6-r8cw-gqwh>)
- [修正 \(github\.com\)](<https://github.com/grokability/snipe-it/commit/397de5a5e884c4d881592af24b2d0ec9a477ee5e>)
- [github\.com](<https://github.com/grokability/snipe-it/releases/tag/v8.8.0>)
