---
{
  "uuid": "ee791e2b-11f0-4bbe-bfdd-fbe59ed7e44c",
  "ids": [
    "CVE-2026-109416"
  ],
  "title": "Advantech WISE-6610 firmware before 1.2.6 contains an OS command injection vulnerability in the 802.1X Authenticator settings that allows...",
  "summary": "Advantech WISE-6610 firmware before 1.2.6 contains an OS command injection vulnerability in the 802.1X Authenticator settings that allows authenticated users with write access to execute arbitrary commands as root. The exempt MAC address fields are validated only in the browser and saved without server-side validation, and the firewall start-up script builds iptables commands from these values and executes them with eval as root.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.2,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-109416",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-109416"
    },
    {
      "kind": "reference",
      "url": "https://advcloudfiles.advantech.com/cms/71864ba6-3c80-4747-baae-c3120b666f7b/Security%20Advisory%20PDF%20File/SECURITY_ADVISORY_WISE-6610_v126.pdf",
      "host": "advcloudfiles.advantech.com",
      "label": "advcloudfiles.advantech.com"
    },
    {
      "kind": "reference",
      "url": "https://www.advantech.com/en-us/support/details/firmware?id=1-2K7AXRI",
      "host": "www.advantech.com",
      "label": "www.advantech.com"
    },
    {
      "kind": "reference",
      "url": "https://www.advantech.com/en/security-advisory",
      "host": "www.advantech.com",
      "label": "www.advantech.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/advantech-wise-6610-before-1.2.6-root-command-injection-via-802-1x-exempt-mac",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-02T15:17:10.963Z",
  "updatedAt": "2026-12-03T21:37:37.460Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49"
}
---

# Advantech WISE\-6610 firmware before 1\.2\.6 contains an OS command injection vulnerability in the 802\.1X Authenticator settings that allows\.\.\.

- **ID**: CVE\-2026\-109416
- **危険度**: High（重要） (CVSS 7.2)
- **公開**: 2026-12-02

## 原文

Advantech WISE\-6610 firmware before 1\.2\.6 contains an OS command injection vulnerability in the 802\.1X Authenticator settings that allows authenticated users with write access to execute arbitrary commands as root\. The exempt MAC address fields are validated only in the browser and saved without server\-side validation, and the firewall start\-up script builds iptables commands from these values and executes them with eval as root\.

## リンク

- [NVD CVE\-2026\-109416](<https://nvd.nist.gov/vuln/detail/CVE-2026-109416>)
- [advcloudfiles\.advantech\.com](<https://advcloudfiles.advantech.com/cms/71864ba6-3c80-4747-baae-c3120b666f7b/Security%20Advisory%20PDF%20File/SECURITY_ADVISORY_WISE-6610_v126.pdf>)
- [www\.advantech\.com](<https://www.advantech.com/en-us/support/details/firmware?id=1-2K7AXRI>)
- [www\.advantech\.com](<https://www.advantech.com/en/security-advisory>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/advantech-wise-6610-before-1.2.6-root-command-injection-via-802-1x-exempt-mac>)
