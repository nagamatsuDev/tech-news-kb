---
{
  "uuid": "619cd8ca-6e8e-4d5c-8c1d-a3e8fe5ca4c5",
  "ids": [
    "CVE-2026-134591"
  ],
  "title": "Insertion of Sensitive Information into Log File vulnerability in erlef-cna Varsel allows a reader of the application log to obtain API k...",
  "summary": "Insertion of Sensitive Information into Log File vulnerability in erlef-cna Varsel allows a reader of the application log to obtain API keys.\n\nA client of /ws/gql sends its credential in the connect params, which VarselWeb.GraphqlSocket.connect/3 reads. Phoenix logs these params at info level and filters them by name. The :filter_parameters list in config/config.exs did not match api_key, so each connect wrote the key in plain text. An API key carries the full authority of its user and has no scope. In earlier versions the list also did not match token, so an OAuth access token sent on the same endpoint was logged in the same way.\n\nThis issue affects cna.erlef.org: from 2026-07-30 before 2026-12-02; erlef-cna/varsel: from 55050dace0454eeef3d6c64bdee29f16a537c70b before ff49e7be0fb3e87b7cd6fe1f50da619c8e9406a8.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7,
  "cvssVector": "CVSS:4.0/AV:L/AC:L/AT:P/PR:H/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://github.com/erlef-cna/varsel/security/advisories/GHSA-7v3j-528w-v5mp",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134591",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-134591"
    },
    {
      "kind": "patch",
      "url": "https://github.com/erlef-cna/varsel/commit/55050dace0454eeef3d6c64bdee29f16a537c70b",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/erlef-cna/varsel/commit/ff49e7be0fb3e87b7cd6fe1f50da619c8e9406a8",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://cna.erlef.org/cves/CVE-2026-134591.html",
      "host": "cna.erlef.org",
      "label": "cna.erlef.org"
    },
    {
      "kind": "reference",
      "url": "https://osv.dev/vulnerability/EEF-CVE-2026-134591",
      "host": "osv.dev",
      "label": "osv.dev"
    }
  ],
  "publishedAt": "2026-12-02T13:17:12.147Z",
  "updatedAt": "2026-12-02T17:17:23.113Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# Insertion of Sensitive Information into Log File vulnerability in erlef\-cna Varsel allows a reader of the application log to obtain API k\.\.\.

- **ID**: CVE\-2026\-134591
- **危険度**: High（重要） (CVSS 7.0)
- **公開**: 2026-12-02

## 原文

Insertion of Sensitive Information into Log File vulnerability in erlef\-cna Varsel allows a reader of the application log to obtain API keys\.
  
A client of /ws/gql sends its credential in the connect params, which VarselWeb\.GraphqlSocket\.connect/3 reads\. Phoenix logs these params at info level and filters them by name\. The \:filter\_parameters list in config/config\.exs did not match api\_key, so each connect wrote the key in plain text\. An API key carries the full authority of its user and has no scope\. In earlier versions the list also did not match token, so an OAuth access token sent on the same endpoint was logged in the same way\.
  
This issue affects cna\.erlef\.org\: from 2026\-07\-30 before 2026\-12\-02; erlef\-cna/varsel\: from 55050dace0454eeef3d6c64bdee29f16a537c70b before ff49e7be0fb3e87b7cd6fe1f50da619c8e9406a8\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/erlef-cna/varsel/security/advisories/GHSA-7v3j-528w-v5mp>)
- [NVD CVE\-2026\-134591](<https://nvd.nist.gov/vuln/detail/CVE-2026-134591>)
- [修正 \(github\.com\)](<https://github.com/erlef-cna/varsel/commit/55050dace0454eeef3d6c64bdee29f16a537c70b>)
- [修正 \(github\.com\)](<https://github.com/erlef-cna/varsel/commit/ff49e7be0fb3e87b7cd6fe1f50da619c8e9406a8>)
- [cna\.erlef\.org](<https://cna.erlef.org/cves/CVE-2026-134591.html>)
- [osv\.dev](<https://osv.dev/vulnerability/EEF-CVE-2026-134591>)
