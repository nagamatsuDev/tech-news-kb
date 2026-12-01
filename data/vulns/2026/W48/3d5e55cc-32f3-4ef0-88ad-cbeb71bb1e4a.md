---
{
  "uuid": "3d5e55cc-32f3-4ef0-88ad-cbeb71bb1e4a",
  "ids": [
    "CVE-2026-134023",
    "GHSA-46f8-hgf3-9p6m"
  ],
  "title": "TastyIgniter: Password reset code comparison is not constant-time (timing side-channel)",
  "summary": "### Summary The password-reset code verification compares the submitted code to the stored value using PHP's `!=` operator instead of a constant-time comparison function, creating a theoretical timing side-channel on a security-sensitive token comparison. ### Details `checkResetPasswordCode()` (`src/Auth/Models/User.php`, ~lines 160-175): if ($this->reset_code != $resetCode) { return false; } PHP's `!=` on strings short-circuits on the first differing byte, which is a textbook timing side-channel for a security token comparison, versus using `hash_equals()`. ### PoC Not exploited live. The log",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.4,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "Packagist",
      "name": "tastyigniter/ti-ext-user",
      "vulnerableRange": "< 4.2.0",
      "fixedVersion": "4.2.0"
    }
  ],
  "sources": [
    "nvd",
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/tastyigniter/TastyIgniter/security/advisories/GHSA-46f8-hgf3-9p6m",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134023",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-134023"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-46f8-hgf3-9p6m",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-46f8-hgf3-9p6m"
    },
    {
      "kind": "patch",
      "url": "https://github.com/tastyigniter/ti-ext-user/pull/47",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/tastyigniter/ti-ext-user/commit/a4b10ba2ccff2e00889496ffa98ad61732922ca6",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/tastyigniter/ti-ext-user/releases/tag/v4.2.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-11-23T23:17:05.283Z",
  "updatedAt": "2026-11-30T20:55:52Z",
  "firstSeenAt": "2026-11-24T09:50:50.375Z",
  "week": "2026-W48"
}
---

# TastyIgniter\: Password reset code comparison is not constant\-time \(timing side\-channel\)

- **ID**: CVE\-2026\-134023 / GHSA\-46f8\-hgf3\-9p6m
- **危険度**: High（重要） (CVSS 7.4)
- **言語**: PHP
- **パッケージ**: Packagist/tastyigniter/ti\-ext\-user &lt; 4\.2\.0 → 4\.2\.0
- **公開**: 2026-11-23

## 原文

\#\#\# Summary The password\-reset code verification compares the submitted code to the stored value using PHP's \`\!\=\` operator instead of a constant\-time comparison function, creating a theoretical timing side\-channel on a security\-sensitive token comparison\. \#\#\# Details \`checkResetPasswordCode\(\)\` \(\`src/Auth/Models/User\.php\`, \~lines 160\-175\)\: if \(\$this\-&gt;reset\_code \!\= \$resetCode\) \{ return false; \} PHP's \`\!\=\` on strings short\-circuits on the first differing byte, which is a textbook timing side\-channel for a security token comparison, versus using \`hash\_equals\(\)\`\. \#\#\# PoC Not exploited live\. The log

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/tastyigniter/TastyIgniter/security/advisories/GHSA-46f8-hgf3-9p6m>)
- [NVD CVE\-2026\-134023](<https://nvd.nist.gov/vuln/detail/CVE-2026-134023>)
- [GitHub Advisory GHSA\-46f8\-hgf3\-9p6m](<https://github.com/advisories/GHSA-46f8-hgf3-9p6m>)
- [修正 \(github\.com\)](<https://github.com/tastyigniter/ti-ext-user/pull/47>)
- [修正 \(github\.com\)](<https://github.com/tastyigniter/ti-ext-user/commit/a4b10ba2ccff2e00889496ffa98ad61732922ca6>)
- [github\.com](<https://github.com/tastyigniter/ti-ext-user/releases/tag/v4.2.0>)
