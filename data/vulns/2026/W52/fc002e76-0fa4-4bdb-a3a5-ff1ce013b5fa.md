---
{
  "uuid": "fc002e76-0fa4-4bdb-a3a5-ff1ce013b5fa",
  "ids": [
    "CVE-2026-158295"
  ],
  "title": "biobb_common before 5.4.1 contains an OS command injection vulnerability in unzip_list() and unzip_top() that allows attackers to execute...",
  "summary": "biobb_common before 5.4.1 contains an OS command injection vulnerability in unzip_list() and unzip_top() that allows attackers to execute shell commands via crafted zip member names. Attackers can supply topology or trajectory zips with shell metacharacters in member names, which CmdWrapper.launch() runs unquoted with shell=True when biobb_gromacs blocks process them.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.8,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-158295",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-158295"
    },
    {
      "kind": "patch",
      "url": "https://github.com/bioexcel/biobb_common/commit/6a07c9e7c00ad14d72bcc4f42e11febd566ac452",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/bioexcel/biobb_common/blob/v5.4.0/biobb_common/command_wrapper/cmd_wrapper.py#L64-L79",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/bioexcel/biobb_common/blob/v5.4.0/biobb_common/tools/file_utils.py#L155-L172",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/bioexcel/biobb_common/blob/v5.4.0/biobb_common/tools/file_utils.py#L235-L253",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/bioexcel/biobb_common/issues/21",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/biobb-common-before-5.4.1-os-command-injection-via-zip-member-names-in-unzip-top",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-22T23:18:40.950Z",
  "updatedAt": "2026-12-22T23:18:40.950Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# biobb\_common before 5\.4\.1 contains an OS command injection vulnerability in unzip\_list\(\) and unzip\_top\(\) that allows attackers to execute\.\.\.

- **ID**: CVE\-2026\-158295
- **危険度**: High（重要） (CVSS 7.8)
- **公開**: 2026-12-22

## 原文

biobb\_common before 5\.4\.1 contains an OS command injection vulnerability in unzip\_list\(\) and unzip\_top\(\) that allows attackers to execute shell commands via crafted zip member names\. Attackers can supply topology or trajectory zips with shell metacharacters in member names, which CmdWrapper\.launch\(\) runs unquoted with shell\=True when biobb\_gromacs blocks process them\.

## リンク

- [NVD CVE\-2026\-158295](<https://nvd.nist.gov/vuln/detail/CVE-2026-158295>)
- [修正 \(github\.com\)](<https://github.com/bioexcel/biobb_common/commit/6a07c9e7c00ad14d72bcc4f42e11febd566ac452>)
- [github\.com](<https://github.com/bioexcel/biobb_common/blob/v5.4.0/biobb_common/command_wrapper/cmd_wrapper.py#L64-L79>)
- [github\.com](<https://github.com/bioexcel/biobb_common/blob/v5.4.0/biobb_common/tools/file_utils.py#L155-L172>)
- [github\.com](<https://github.com/bioexcel/biobb_common/blob/v5.4.0/biobb_common/tools/file_utils.py#L235-L253>)
- [github\.com](<https://github.com/bioexcel/biobb_common/issues/21>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/biobb-common-before-5.4.1-os-command-injection-via-zip-member-names-in-unzip-top>)
