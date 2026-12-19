---
{
  "uuid": "bd85954b-1bad-414a-9ac1-deaf93ee5e6a",
  "ids": [
    "CVE-2026-152975"
  ],
  "title": "mcp-atlassian before 0.24.1 contains an authorization bypass vulnerability that allows restricted users to escape JIRA_PROJECTS_FILTER an...",
  "summary": "mcp-atlassian before 0.24.1 contains an authorization bypass vulnerability that allows restricted users to escape JIRA_PROJECTS_FILTER and CONFLUENCE_SPACES_FILTER because only search and Jira get_issue enforce them. Attackers can call tools like download_attachments, get_page_content, delete_issue, or move_issue with arbitrary keys to read, modify, delete, or exfiltrate data in off-limits projects and spaces.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N",
  "os": [],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-xv8h-26ch-vfh9",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-152975",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-152975"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/mcp-atlassian-before-0.24.1-authorization-bypass-of-project-and-space-allowlist",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-15T22:20:16.530Z",
  "updatedAt": "2026-12-18T18:19:11.170Z",
  "firstSeenAt": "2026-12-16T10:03:51.754Z",
  "week": "2026-W51"
}
---

# mcp\-atlassian before 0\.24\.1 contains an authorization bypass vulnerability that allows restricted users to escape JIRA\_PROJECTS\_FILTER an\.\.\.

- **ID**: CVE\-2026\-152975
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-15

## 原文

mcp\-atlassian before 0\.24\.1 contains an authorization bypass vulnerability that allows restricted users to escape JIRA\_PROJECTS\_FILTER and CONFLUENCE\_SPACES\_FILTER because only search and Jira get\_issue enforce them\. Attackers can call tools like download\_attachments, get\_page\_content, delete\_issue, or move\_issue with arbitrary keys to read, modify, delete, or exfiltrate data in off\-limits projects and spaces\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-xv8h-26ch-vfh9>)
- [NVD CVE\-2026\-152975](<https://nvd.nist.gov/vuln/detail/CVE-2026-152975>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/mcp-atlassian-before-0.24.1-authorization-bypass-of-project-and-space-allowlist>)
