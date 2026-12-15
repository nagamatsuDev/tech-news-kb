---
{
  "uuid": "4c88a3a3-be3a-4a8d-afd6-3f99f03ddef9",
  "ids": [
    "CVE-2026-151162"
  ],
  "title": "A vulnerability was identified in lelong182 FileManager up to a7497307d444f795d4f4186b9704c1b73204cb23.",
  "summary": "A vulnerability was identified in lelong182 FileManager up to a7497307d444f795d4f4186b9704c1b73204cb23. Affected by this vulnerability is the function create_folder/rename_folder of the file application/modules/filemanager/controllers/filemanager.php. Such manipulation leads to path traversal. The attack can be launched remotely. The exploit is publicly available and might be used. The project was informed of the problem early through an issue report but has not responded yet.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L",
  "os": [],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-151162",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-151162"
    },
    {
      "kind": "reference",
      "url": "https://github.com/lelong182/FileManager/",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/lelong182/FileManager/issues/5",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/cve/CVE-2026-151162",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/submit/1122438",
      "host": "vuldb.com",
      "label": "vuldb.com"
    },
    {
      "kind": "reference",
      "url": "https://vuldb.com/vuln/457293",
      "host": "vuldb.com",
      "label": "vuldb.com"
    }
  ],
  "publishedAt": "2026-12-14T18:20:07.123Z",
  "updatedAt": "2026-12-15T00:18:15.160Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# A vulnerability was identified in lelong182 FileManager up to a7497307d444f795d4f4186b9704c1b73204cb23\.

- **ID**: CVE\-2026\-151162
- **危険度**: High（重要） (CVSS 7.3)
- **言語**: PHP
- **公開**: 2026-12-14

## 原文

A vulnerability was identified in lelong182 FileManager up to a7497307d444f795d4f4186b9704c1b73204cb23\. Affected by this vulnerability is the function create\_folder/rename\_folder of the file application/modules/filemanager/controllers/filemanager\.php\. Such manipulation leads to path traversal\. The attack can be launched remotely\. The exploit is publicly available and might be used\. The project was informed of the problem early through an issue report but has not responded yet\.

## リンク

- [NVD CVE\-2026\-151162](<https://nvd.nist.gov/vuln/detail/CVE-2026-151162>)
- [github\.com](<https://github.com/lelong182/FileManager/>)
- [github\.com](<https://github.com/lelong182/FileManager/issues/5>)
- [vuldb\.com](<https://vuldb.com/cve/CVE-2026-151162>)
- [vuldb\.com](<https://vuldb.com/submit/1122438>)
- [vuldb\.com](<https://vuldb.com/vuln/457293>)
