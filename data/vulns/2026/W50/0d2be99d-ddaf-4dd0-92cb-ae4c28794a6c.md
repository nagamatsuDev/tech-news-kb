---
{
  "uuid": "0d2be99d-ddaf-4dd0-92cb-ae4c28794a6c",
  "ids": [
    "CVE-2026-56105"
  ],
  "title": "Iocharger firmware before 20261027 contains an OS command injection vulnerability that allows a malicious OCPP backend to execute root co...",
  "summary": "Iocharger firmware before 20261027 contains an OS command injection vulnerability that allows a malicious OCPP backend to execute root commands via vendor-specific DataTransfer requests. Attackers who redirect the charger, intercept non-TLS connections, or compromise the Central System can run shell commands as root on every connected charger.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-56105",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-56105"
    },
    {
      "kind": "reference",
      "url": "https://signal11.io/advisories/iocharger-ocpp-remote-code-execution",
      "host": "signal11.io",
      "label": "signal11.io"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/iocharger-firmware-before-20261027-os-command-injection-via-ocpp-datatransfer",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-11T15:19:50.033Z",
  "updatedAt": "2026-12-11T18:24:14.993Z",
  "firstSeenAt": "2026-12-12T12:07:09.979Z",
  "week": "2026-W50"
}
---

# Iocharger firmware before 20261027 contains an OS command injection vulnerability that allows a malicious OCPP backend to execute root co\.\.\.

- **ID**: CVE\-2026\-56105
- **危険度**: High（重要） (CVSS 8.1)
- **公開**: 2026-12-11

## 原文

Iocharger firmware before 20261027 contains an OS command injection vulnerability that allows a malicious OCPP backend to execute root commands via vendor\-specific DataTransfer requests\. Attackers who redirect the charger, intercept non\-TLS connections, or compromise the Central System can run shell commands as root on every connected charger\.

## リンク

- [NVD CVE\-2026\-56105](<https://nvd.nist.gov/vuln/detail/CVE-2026-56105>)
- [signal11\.io](<https://signal11.io/advisories/iocharger-ocpp-remote-code-execution>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/iocharger-firmware-before-20261027-os-command-injection-via-ocpp-datatransfer>)
