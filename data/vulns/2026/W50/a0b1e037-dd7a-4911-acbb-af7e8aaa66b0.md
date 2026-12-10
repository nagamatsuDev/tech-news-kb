---
{
  "uuid": "a0b1e037-dd7a-4911-acbb-af7e8aaa66b0",
  "ids": [
    "CVE-2026-148922"
  ],
  "title": "OpenEMR before 8.6.0 contains a server-side request forgery vulnerability in the FaxSMS RingCentral fetchTextMessage action that allows a...",
  "summary": "OpenEMR before 8.6.0 contains a server-side request forgery vulnerability in the FaxSMS RingCentral fetchTextMessage action that allows authenticated users to forward the RingCentral bearer token to arbitrary destinations. Attackers with the patients/demo module ACL can supply an absolute HTTP(S) uri parameter to leak the token, reach internal hosts, and read responses.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:L/A:N",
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
      "url": "https://github.com/openemr/openemr/security/advisories/GHSA-qc73-4hqx-qh25",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-148922",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-148922"
    },
    {
      "kind": "reference",
      "url": "https://github.com/openemr/openemr/releases/tag/v8_6_0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/openemr-before-8.6.0-ssrf-via-faxsms-fetchtextmessage-uri-parameter",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-09T20:24:44.450Z",
  "updatedAt": "2026-12-09T22:17:55.940Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# OpenEMR before 8\.6\.0 contains a server\-side request forgery vulnerability in the FaxSMS RingCentral fetchTextMessage action that allows a\.\.\.

- **ID**: CVE\-2026\-148922
- **危険度**: High（重要） (CVSS 7.1)
- **公開**: 2026-12-09

## 原文

OpenEMR before 8\.6\.0 contains a server\-side request forgery vulnerability in the FaxSMS RingCentral fetchTextMessage action that allows authenticated users to forward the RingCentral bearer token to arbitrary destinations\. Attackers with the patients/demo module ACL can supply an absolute HTTP\(S\) uri parameter to leak the token, reach internal hosts, and read responses\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/openemr/openemr/security/advisories/GHSA-qc73-4hqx-qh25>)
- [NVD CVE\-2026\-148922](<https://nvd.nist.gov/vuln/detail/CVE-2026-148922>)
- [github\.com](<https://github.com/openemr/openemr/releases/tag/v8_6_0>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/openemr-before-8.6.0-ssrf-via-faxsms-fetchtextmessage-uri-parameter>)
