---
{
  "uuid": "ab7c54f9-3fec-4b20-ac4c-9b0c52bcf3d5",
  "ids": [
    "CVE-2026-107879"
  ],
  "title": "NextGen Healthcare Mirth Connect Administrator Launcher before 1.6.1 loads and saves its user truststore with a fixed empty password, so ...",
  "summary": "NextGen Healthcare Mirth Connect Administrator Launcher before 1.6.1 loads and saves its user truststore with a fixed empty password, so the integrity check of the file gives no protection. A local attacker who can write to the truststore file can replace it with one that contains certificates of the attacker's choice, and the launcher loads it without an error.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.1,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-107879",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-107879"
    },
    {
      "kind": "reference",
      "url": "https://successcommunity.nextgen.com/s/article/Mirth-Plug-In-Central",
      "host": "successcommunity.nextgen.com",
      "label": "successcommunity.nextgen.com"
    }
  ],
  "publishedAt": "2026-12-24T08:19:31.553Z",
  "updatedAt": "2026-12-24T08:19:31.553Z",
  "firstSeenAt": "2026-12-25T02:53:11.845Z",
  "week": "2026-W52"
}
---

# NextGen Healthcare Mirth Connect Administrator Launcher before 1\.6\.1 loads and saves its user truststore with a fixed empty password, so \.\.\.

- **ID**: CVE\-2026\-107879
- **危険度**: High（重要） (CVSS 7.1)
- **公開**: 2026-12-24

## 原文

NextGen Healthcare Mirth Connect Administrator Launcher before 1\.6\.1 loads and saves its user truststore with a fixed empty password, so the integrity check of the file gives no protection\. A local attacker who can write to the truststore file can replace it with one that contains certificates of the attacker's choice, and the launcher loads it without an error\.

## リンク

- [NVD CVE\-2026\-107879](<https://nvd.nist.gov/vuln/detail/CVE-2026-107879>)
- [successcommunity\.nextgen\.com](<https://successcommunity.nextgen.com/s/article/Mirth-Plug-In-Central>)
