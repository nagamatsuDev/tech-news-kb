---
{
  "uuid": "9f373bfd-f4b8-4f18-ad5f-de7c8e1f07ca",
  "ids": [
    "CVE-2026-151736"
  ],
  "title": "Since Symfony 7.4, HtmlSanitizer uses the native HTML5 parser of PHP 8.4 and higher.",
  "summary": "Since Symfony 7.4, HtmlSanitizer uses the native HTML5 parser of PHP 8.4 and higher. As the HTML5 specification says, this parser creates the unclosed formatting elements, like <b>, again in each block that follows them. The specification caps the copies of identical elements at three, but not the copies of elements that have distinct attributes. The default input limit, maxInputLength, then doesn't bound the size of the tree.\n\n8 KB of input, like 400 distinct <b id=N> tags followed by <p> tags, exhaust a memory limit of 128 MB. 20 KB take about 30 seconds and 1.8 GB. This happens with the default configuration, in every context and whatever the allowed elements. MastermindsParser, the parser of Symfony 7.4 on lower PHP versions, isn't affected.\n\nNativeParser now renames the formatting tags before parsing, so that the parser handles them as ordinary elements, and renames them back after. Well-formed documents give the same output. For badly nested formatting tags, the output is now close to the one of MastermindsParser.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.7,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/symfony/symfony/security/advisories/GHSA-q77m-ghh9-xjvj",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151736",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151736"
    },
    {
      "kind": "patch",
      "url": "https://github.com/symfony/symfony/commit/60bcba07ad0fd2ba2440e3aa3ea90fe90a273e7a",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://symfony.com/cve-2026-151736",
      "host": "symfony.com",
      "label": "symfony.com"
    }
  ],
  "publishedAt": "2026-12-16T09:18:00.280Z",
  "updatedAt": "2026-12-16T22:22:18.420Z",
  "firstSeenAt": "2026-12-16T10:03:51.754Z",
  "week": "2026-W51"
}
---

# Since Symfony 7\.4, HtmlSanitizer uses the native HTML5 parser of PHP 8\.4 and higher\.

- **ID**: CVE\-2026\-151736
- **危険度**: High（重要） (CVSS 8.7)
- **言語**: PHP
- **公開**: 2026-12-16

## 原文

Since Symfony 7\.4, HtmlSanitizer uses the native HTML5 parser of PHP 8\.4 and higher\. As the HTML5 specification says, this parser creates the unclosed formatting elements, like &lt;b&gt;, again in each block that follows them\. The specification caps the copies of identical elements at three, but not the copies of elements that have distinct attributes\. The default input limit, maxInputLength, then doesn't bound the size of the tree\.
  
8 KB of input, like 400 distinct &lt;b id\=N&gt; tags followed by &lt;p&gt; tags, exhaust a memory limit of 128 MB\. 20 KB take about 30 seconds and 1\.8 GB\. This happens with the default configuration, in every context and whatever the allowed elements\. MastermindsParser, the parser of Symfony 7\.4 on lower PHP versions, isn't affected\.
  
NativeParser now renames the formatting tags before parsing, so that the parser handles them as ordinary elements, and renames them back after\. Well\-formed documents give the same output\. For badly nested formatting tags, the output is now close to the one of MastermindsParser\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/symfony/symfony/security/advisories/GHSA-q77m-ghh9-xjvj>)
- [NVD CVE\-2026\-151736](<https://nvd.nist.gov/vuln/detail/CVE-2026-151736>)
- [修正 \(github\.com\)](<https://github.com/symfony/symfony/commit/60bcba07ad0fd2ba2440e3aa3ea90fe90a273e7a>)
- [symfony\.com](<https://symfony.com/cve-2026-151736>)
