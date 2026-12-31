---
{
  "uuid": "9bc4b6ae-dace-4ba6-833f-d5f8f81a8bd6",
  "ids": [
    "CVE-2026-64625",
    "GHSA-rc5x-vh5v-473f"
  ],
  "title": "AVideo has an incomplete fix for CVE-2026-45578: `execAsync()` re-wrapping in `sh -c \"…\"`",
  "summary": "# Responsible-disclosure draft — AVideo **Title:** Incomplete fix for CVE-2026-45578: `execAsync()` re-wrapping in `sh -c \"…\"` re-enables OS command injection via `$()`/backtick despite `escapeshellarg()` **Summary** The remediation for CVE-2026-45578 (GHSA-xw67-cg5f-4m2r) replaced unsafe single-quote interpolation in `plugin/Live/on_publish.php` with `escapeshellarg()` per token — the primitive the advisory recommended and that the project already uses in ~137 places. However, the patched code forwards the assembled command to the shared helper `execAsync()` (`objects/functionsExec.php`), whi",
  "titleJa": "AVideo は CVE-2026-45578 に対する不完全な修正がある。",
  "summaryJa": "#Responsible-disclosure draft — CVE-2026-45578:`execAsync()`re-wrapping in `sh-c\"...\"`re-enable OS command injection via `$()`/backtick despite `escapeshellarg()`*summary**CVE-26-45578 (GHSA-xw67-cg5f-4m2r) の修復は、\"plugin/Live/on_publish.php` with `escapeshellshellarg()`per totoken\"で安全でないシングルクォート補間を置き換えた。しかし、パッチが適用されたコードは、アセンブリされたコマンドを共有ヘルパー `execAsync()` (`objects/ functionsExec.php`) に転送します。)。。。。。。。。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "Packagist",
      "name": "wwbn/avideo",
      "vulnerableRange": "<= 29.0",
      "fixedVersion": "29.1.0"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/WWBN/AVideo/security/advisories/GHSA-rc5x-vh5v-473f",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-64625",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-64625"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-rc5x-vh5v-473f",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-rc5x-vh5v-473f"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/avideo-before-os-command-injection-via-execasync",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-30T19:18:29Z",
  "updatedAt": "2026-12-30T19:18:33Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# AVideo は CVE\-2026\-45578 に対する不完全な修正がある。

- **ID**: CVE\-2026\-64625 / GHSA\-rc5x\-vh5v\-473f
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: PHP
- **パッケージ**: Packagist/wwbn/avideo &lt;\= 29\.0 → 29\.1\.0
- **公開**: 2026-12-30

## 概要（機械翻訳）

\#Responsible\-disclosure draft — CVE\-2026\-45578\:\`execAsync\(\)\`re\-wrapping in \`sh\-c"\.\.\."\`re\-enable OS command injection via \`\$\(\)\`/backtick despite \`escapeshellarg\(\)\`\*summary\*\*CVE\-26\-45578 \(GHSA\-xw67\-cg5f\-4m2r\) の修復は、"plugin/Live/on\_publish\.php\` with \`escapeshellshellarg\(\)\`per totoken"で安全でないシングルクォート補間を置き換えた。しかし、パッチが適用されたコードは、アセンブリされたコマンドを共有ヘルパー \`execAsync\(\)\` \(\`objects/ functionsExec\.php\`\) に転送します。\)。。。。。。。。。

## 原文

\# Responsible\-disclosure draft — AVideo \*\*Title\:\*\* Incomplete fix for CVE\-2026\-45578\: \`execAsync\(\)\` re\-wrapping in \`sh \-c "…"\` re\-enables OS command injection via \`\$\(\)\`/backtick despite \`escapeshellarg\(\)\` \*\*Summary\*\* The remediation for CVE\-2026\-45578 \(GHSA\-xw67\-cg5f\-4m2r\) replaced unsafe single\-quote interpolation in \`plugin/Live/on\_publish\.php\` with \`escapeshellarg\(\)\` per token — the primitive the advisory recommended and that the project already uses in \~137 places\. However, the patched code forwards the assembled command to the shared helper \`execAsync\(\)\` \(\`objects/functionsExec\.php\`\), whi

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/WWBN/AVideo/security/advisories/GHSA-rc5x-vh5v-473f>)
- [NVD CVE\-2026\-64625](<https://nvd.nist.gov/vuln/detail/CVE-2026-64625>)
- [GitHub Advisory GHSA\-rc5x\-vh5v\-473f](<https://github.com/advisories/GHSA-rc5x-vh5v-473f>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/avideo-before-os-command-injection-via-execasync>)
