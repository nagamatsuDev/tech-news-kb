---
{
  "uuid": "9636ffb1-fff7-44b8-acae-cc66061cafe9",
  "ids": [
    "CVE-2026-162187"
  ],
  "title": "A weakness has been identified in letta-ai letta-code up to 0.34.124.",
  "summary": "A weakness has been identified in letta-ai letta-code up to 0.34.124. Affected is the function normalizeScopePath of the file src/permissions/read-only-shell.ts of the component Permission Checker. This manipulation causes file inclusion. The attack is possible to be carried out remotely. The exploit has been made available to the public and could be used for attacks. It is still unclear if this vulnerability genuinely exists. The project explains: \"Letta Code is a local agent harness that runs shell commands and edits files with the host user's privileges. Permission modes, tool approval prompts, shell/memory-directory allowlists, and memory pre-commit/frontmatter hooks are explicitly documented as best-effort user conveniences to reduce accidental actions, not security boundaries; operators who require hard isolation are directed to run Letta Code inside an external VM or container.\"",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162187",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162187"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ZSH402/FINDING-Letta-Code-arbitrary-file-write",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-162187",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1141913",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/467258",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/467258/cti",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-12-30T17:18:14.407Z",
  "updatedAt": "2026-12-30T17:18:14.730Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# A weakness has been identified in letta\-ai letta\-code up to 0\.34\.124\.

- **ID**: CVE\-2026\-162187
- **危険度**: High（重要） (CVSS 7.3)
- **公開**: 2026-12-30

## 原文

A weakness has been identified in letta\-ai letta\-code up to 0\.34\.124\. Affected is the function normalizeScopePath of the file src/permissions/read\-only\-shell\.ts of the component Permission Checker\. This manipulation causes file inclusion\. The attack is possible to be carried out remotely\. The exploit has been made available to the public and could be used for attacks\. It is still unclear if this vulnerability genuinely exists\. The project explains\: "Letta Code is a local agent harness that runs shell commands and edits files with the host user's privileges\. Permission modes, tool approval prompts, shell/memory\-directory allowlists, and memory pre\-commit/frontmatter hooks are explicitly documented as best\-effort user conveniences to reduce accidental actions, not security boundaries; operators who require hard isolation are directed to run Letta Code inside an external VM or container\."

## リンク

- [NVD CVE\-2026\-162187](<https://nvd.nist.gov/vuln/detail/CVE-2026-162187>)
- [github\.com](<https://github.com/ZSH402/FINDING-Letta-Code-arbitrary-file-write>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-162187>)
- [vuldb\.com](<https://vuldb.com/submit/1141913>)
- [vuldb\.com](<https://vuldb.com/vuln/467258>)
- [vuldb\.com](<https://vuldb.com/vuln/467258/cti>)
