---
{
  "uuid": "a7bfeeeb-55ba-4505-b2af-d86ff916ce39",
  "ids": [
    "CVE-2026-155687"
  ],
  "title": "Improper link resolution before file access exists in the code artifact packaging in the AWS Lambda Deploy GitHub Action before 1.2.0.",
  "summary": "Improper link resolution before file access exists in the code artifact packaging in the AWS Lambda Deploy GitHub Action before 1.2.0. This might allow an actor who can add files to the artifact directory to obtain the deployment role's temporary AWS credentials via a symbolic link that points outside that directory. This affects deployments that use the ZIP package type.\n\n\n\nTo remediate this issue, users should upgrade to version 1.2.0 or later.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.7,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N",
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
      "url": "https://github.com/aws-actions/aws-lambda-deploy/security/advisories/GHSA-jp72-g48x-2646",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-155687",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-155687"
    },
    {
      "kind": "reference",
      "url": "https://aws.amazon.com/security/security-bulletins/2026-234-aws/",
      "host": "aws.amazon.com",
      "label": "aws.amazon.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/aws-actions/aws-lambda-deploy/releases/tag/v1.2.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-18T21:18:20.110Z",
  "updatedAt": "2026-12-21T22:26:45.143Z",
  "firstSeenAt": "2026-12-19T01:52:55.936Z",
  "week": "2026-W51"
}
---

# Improper link resolution before file access exists in the code artifact packaging in the AWS Lambda Deploy GitHub Action before 1\.2\.0\.

- **ID**: CVE\-2026\-155687
- **危険度**: High（重要） (CVSS 7.7)
- **公開**: 2026-12-18

## 原文

Improper link resolution before file access exists in the code artifact packaging in the AWS Lambda Deploy GitHub Action before 1\.2\.0\. This might allow an actor who can add files to the artifact directory to obtain the deployment role's temporary AWS credentials via a symbolic link that points outside that directory\. This affects deployments that use the ZIP package type\.
  
To remediate this issue, users should upgrade to version 1\.2\.0 or later\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/aws-actions/aws-lambda-deploy/security/advisories/GHSA-jp72-g48x-2646>)
- [NVD CVE\-2026\-155687](<https://nvd.nist.gov/vuln/detail/CVE-2026-155687>)
- [aws\.amazon\.com](<https://aws.amazon.com/security/security-bulletins/2026-234-aws/>)
- [github\.com](<https://github.com/aws-actions/aws-lambda-deploy/releases/tag/v1.2.0>)
