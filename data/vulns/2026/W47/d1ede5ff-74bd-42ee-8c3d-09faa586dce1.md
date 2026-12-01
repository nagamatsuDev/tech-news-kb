---
{
  "uuid": "d1ede5ff-74bd-42ee-8c3d-09faa586dce1",
  "ids": [
    "CVE-2026-61832",
    "GHSA-9xfw-vx6g-wpmm"
  ],
  "title": "NukeViet CMS: PHP Object Injection to RCE in extension store via unverified HTTP response",
  "summary": "### Impact **PHP Object Injection leading to Remote Code Execution (RCE).** The extension/store management handlers deserialize an HTTP response body with an unrestricted `unserialize()` (no `allowed_classes` restriction), while the bundled HTTP client disables TLS certificate verification by default. Because the certificate of the remote endpoint is not validated, a network / man-in-the-middle (MITM) attacker positioned on the path to the store endpoint (e.g. via DNS spoofing, a hostile/shared network, or a compromised resolver/upstream) can substitute the response body with an attacker-chose",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "Packagist",
      "name": "nukeviet/nukeviet",
      "vulnerableRange": "< 4.6.00",
      "fixedVersion": "4.6.00"
    }
  ],
  "sources": [
    "nvd",
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/nukeviet/nukeviet/security/advisories/GHSA-9xfw-vx6g-wpmm",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-61832",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-61832"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-9xfw-vx6g-wpmm",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-9xfw-vx6g-wpmm"
    },
    {
      "kind": "patch",
      "url": "https://github.com/nukeviet/nukeviet/commit/099ec8cc4734ba8c1b871653ee454367a07446cc",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/nukeviet/nukeviet/releases/tag/4.6.00",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://nukeviet.vn/vi/news/Tin-tuc/thong-bao-phat-hanh-nukeviet-4-6-00-855.html",
      "host": "nukeviet.vn",
      "label": "nukeviet.vn"
    }
  ],
  "publishedAt": "2026-11-20T19:18:52.917Z",
  "updatedAt": "2026-11-30T19:55:15Z",
  "firstSeenAt": "2026-11-24T09:50:50.375Z",
  "week": "2026-W47"
}
---

# NukeViet CMS\: PHP Object Injection to RCE in extension store via unverified HTTP response

- **ID**: CVE\-2026\-61832 / GHSA\-9xfw\-vx6g\-wpmm
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: PHP
- **パッケージ**: Packagist/nukeviet/nukeviet &lt; 4\.6\.00 → 4\.6\.00
- **公開**: 2026-11-20

## 原文

\#\#\# Impact \*\*PHP Object Injection leading to Remote Code Execution \(RCE\)\.\*\* The extension/store management handlers deserialize an HTTP response body with an unrestricted \`unserialize\(\)\` \(no \`allowed\_classes\` restriction\), while the bundled HTTP client disables TLS certificate verification by default\. Because the certificate of the remote endpoint is not validated, a network / man\-in\-the\-middle \(MITM\) attacker positioned on the path to the store endpoint \(e\.g\. via DNS spoofing, a hostile/shared network, or a compromised resolver/upstream\) can substitute the response body with an attacker\-chose

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/nukeviet/nukeviet/security/advisories/GHSA-9xfw-vx6g-wpmm>)
- [NVD CVE\-2026\-61832](<https://nvd.nist.gov/vuln/detail/CVE-2026-61832>)
- [GitHub Advisory GHSA\-9xfw\-vx6g\-wpmm](<https://github.com/advisories/GHSA-9xfw-vx6g-wpmm>)
- [修正 \(github\.com\)](<https://github.com/nukeviet/nukeviet/commit/099ec8cc4734ba8c1b871653ee454367a07446cc>)
- [github\.com](<https://github.com/nukeviet/nukeviet/releases/tag/4.6.00>)
- [nukeviet\.vn](<https://nukeviet.vn/vi/news/Tin-tuc/thong-bao-phat-hanh-nukeviet-4-6-00-855.html>)
