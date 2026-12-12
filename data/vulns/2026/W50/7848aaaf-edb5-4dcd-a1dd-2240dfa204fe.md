---
{
  "uuid": "7848aaaf-edb5-4dcd-a1dd-2240dfa204fe",
  "ids": [
    "CVE-2026-149480"
  ],
  "title": "markdown-exec from 0.1.0 before 1.14.1 contains a code injection vulnerability in the code_block() helper that wraps output in a fixed ba...",
  "summary": "markdown-exec from 0.1.0 before 1.14.1 contains a code injection vulnerability in the code_block() helper that wraps output in a fixed backtick fence without checking content for longer backtick runs. Attackers controlling displayed data such as files, command output, or tracebacks can close the fence early and append an exec block to run code on the documentation build machine or inject script into the generated site.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149480",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149480"
    },
    {
      "kind": "patch",
      "url": "https://github.com/pawamoy/markdown-exec/commit/52fc3ff60573bc53146cbfb714f860ebff701a6c",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/pawamoy/markdown-exec/blob/1.14.0/src/markdown_exec/_internal/rendering.py#L48-L61",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/pawamoy/markdown-exec/releases/tag/1.14.1",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/markdown-exec-from-0.1.0-before-1.14.1-code-injection-via-code-block-fence-breakout",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-10T15:18:43.247Z",
  "updatedAt": "2026-12-11T21:18:47.267Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# markdown\-exec from 0\.1\.0 before 1\.14\.1 contains a code injection vulnerability in the code\_block\(\) helper that wraps output in a fixed ba\.\.\.

- **ID**: CVE\-2026\-149480
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-10

## 原文

markdown\-exec from 0\.1\.0 before 1\.14\.1 contains a code injection vulnerability in the code\_block\(\) helper that wraps output in a fixed backtick fence without checking content for longer backtick runs\. Attackers controlling displayed data such as files, command output, or tracebacks can close the fence early and append an exec block to run code on the documentation build machine or inject script into the generated site\.

## リンク

- [NVD CVE\-2026\-149480](<https://nvd.nist.gov/vuln/detail/CVE-2026-149480>)
- [修正 \(github\.com\)](<https://github.com/pawamoy/markdown-exec/commit/52fc3ff60573bc53146cbfb714f860ebff701a6c>)
- [github\.com](<https://github.com/pawamoy/markdown-exec/blob/1.14.0/src/markdown_exec/_internal/rendering.py#L48-L61>)
- [github\.com](<https://github.com/pawamoy/markdown-exec/releases/tag/1.14.1>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/markdown-exec-from-0.1.0-before-1.14.1-code-injection-via-code-block-fence-breakout>)
