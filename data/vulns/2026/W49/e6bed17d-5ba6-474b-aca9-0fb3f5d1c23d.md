---
{
  "uuid": "e6bed17d-5ba6-474b-aca9-0fb3f5d1c23d",
  "ids": [
    "CVE-2026-129771"
  ],
  "title": "The extension replaces the token check of the multisite backend login from the extension multisite_belogin.",
  "summary": "The extension replaces the token check of the multisite backend login from the extension multisite_belogin. That login signs a backend user into another site after a cross-site preview. The replacement did not compare the submitted token with the token that was issued, so the check passed whenever a valid token existed for the given backend user. An unauthenticated attacker who knows a backend user ID could therefore log in as that user, including as an administrator. The new session takes over the multi-factor authentication state of the user's session. Exploitation requires that the login path is reachable on a site host and that the targeted backend user has started a cross-site preview shortly before, as the token is valid for only 20 seconds. Previews on the same host do not create a token.",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.2,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129771",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-129771"
    },
    {
      "kind": "reference",
      "url": "https://news.typo3.com/security/advisory/typo3-ext-sa-2026-039",
      "host": "news.typo3.com",
      "label": "news.typo3.com"
    }
  ],
  "publishedAt": "2026-12-01T11:18:52.270Z",
  "updatedAt": "2026-12-02T20:20:30.343Z",
  "firstSeenAt": "2026-12-01T11:28:57.363Z",
  "week": "2026-W49",
  "titleJa": "この拡張機能は、マルチサイトバックエンドログインのトークンチェックを、拡張 multisite_belogin.com から置き換えます。"
}
---

# この拡張機能は、マルチサイトバックエンドログインのトークンチェックを、拡張 multisite\_belogin\.com から置き換えます。

- **ID**: CVE\-2026\-129771
- **危険度**: Critical（緊急） (CVSS 9.2)
- **公開**: 2026-12-01

## 原文

The extension replaces the token check of the multisite backend login from the extension multisite\_belogin\. That login signs a backend user into another site after a cross\-site preview\. The replacement did not compare the submitted token with the token that was issued, so the check passed whenever a valid token existed for the given backend user\. An unauthenticated attacker who knows a backend user ID could therefore log in as that user, including as an administrator\. The new session takes over the multi\-factor authentication state of the user's session\. Exploitation requires that the login path is reachable on a site host and that the targeted backend user has started a cross\-site preview shortly before, as the token is valid for only 20 seconds\. Previews on the same host do not create a token\.

## リンク

- [NVD CVE\-2026\-129771](<https://nvd.nist.gov/vuln/detail/CVE-2026-129771>)
- [news\.typo3\.com](<https://news.typo3.com/security/advisory/typo3-ext-sa-2026-039>)
