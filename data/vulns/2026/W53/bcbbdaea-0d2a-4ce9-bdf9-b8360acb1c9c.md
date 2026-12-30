---
{
  "uuid": "bcbbdaea-0d2a-4ce9-bdf9-b8360acb1c9c",
  "ids": [
    "CVE-2026-135461"
  ],
  "title": "Improper Certificate Validation in SpkiPinningClientTlsStrategy in Apache HttpClient 5.6 through 5.7-beta1 allows a man-in-the-middle to ...",
  "summary": "Improper Certificate Validation in SpkiPinningClientTlsStrategy in Apache HttpClient 5.6 through 5.7-beta1 allows a man-in-the-middle to defeat certificate pinning for a hostname with a trailing dot.\n\n\nSpkiPinningClientTlsStrategy matched configured pin rules against the request hostname as given, without stripping a trailing dot (e.g. \"api.example.com.\"). A pin rule configured for \"api.example.com\" silently did not match a request made to \"api.example.com.\", so pinning was not enforced for that request even though the application believed it was configured and active.\n\n\n\n\nPin rule matching now normalizes the hostname by stripping a trailing dot before comparison. Users are recommended to upgrade to a release that includes this fix on the 5.6.x maintenance branch or on master.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.4,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135461",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-135461"
    },
    {
      "kind": "patch",
      "url": "https://github.com/apache/httpcomponents-client/commit/84ec7b8f464b5bee07266e135e26c39d35b9b0ab",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread.html/om3j4w1ft95q9lm9yc5gk8rkvqpfldr8",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-28T14:19:22.647Z",
  "updatedAt": "2026-12-29T20:19:11.267Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# Improper Certificate Validation in SpkiPinningClientTlsStrategy in Apache HttpClient 5\.6 through 5\.7\-beta1 allows a man\-in\-the\-middle to \.\.\.

- **ID**: CVE\-2026\-135461
- **危険度**: High（重要） (CVSS 7.4)
- **公開**: 2026-12-28

## 原文

Improper Certificate Validation in SpkiPinningClientTlsStrategy in Apache HttpClient 5\.6 through 5\.7\-beta1 allows a man\-in\-the\-middle to defeat certificate pinning for a hostname with a trailing dot\.
  
SpkiPinningClientTlsStrategy matched configured pin rules against the request hostname as given, without stripping a trailing dot \(e\.g\. "api\.example\.com\."\)\. A pin rule configured for "api\.example\.com" silently did not match a request made to "api\.example\.com\.", so pinning was not enforced for that request even though the application believed it was configured and active\.
  
Pin rule matching now normalizes the hostname by stripping a trailing dot before comparison\. Users are recommended to upgrade to a release that includes this fix on the 5\.6\.x maintenance branch or on master\.

## リンク

- [NVD CVE\-2026\-135461](<https://nvd.nist.gov/vuln/detail/CVE-2026-135461>)
- [修正 \(github\.com\)](<https://github.com/apache/httpcomponents-client/commit/84ec7b8f464b5bee07266e135e26c39d35b9b0ab>)
- [lists\.apache\.org](<https://lists.apache.org/thread.html/om3j4w1ft95q9lm9yc5gk8rkvqpfldr8>)
