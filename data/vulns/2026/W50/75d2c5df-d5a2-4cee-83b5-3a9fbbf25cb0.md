---
{
  "uuid": "75d2c5df-d5a2-4cee-83b5-3a9fbbf25cb0",
  "ids": [
    "CVE-2026-147393"
  ],
  "title": "Psono App for Android versions 1.6.1 through 3.3.3 received SAML and OIDC callbacks through the custom com.psono.psono URI scheme.",
  "summary": "Psono App for Android versions 1.6.1 through 3.3.3 received SAML and OIDC callbacks through the custom com.psono.psono URI scheme. Android does not provide exclusive ownership of custom URI schemes, so another installed application could register the same scheme and receive a callback containing the victim's valid SSO token identifier. The login exchange accepted that identifier together with a caller-generated session public key. A malicious application that intercepted and redeemed the callback could therefore receive a Psono session for the victim's account encrypted to an attacker-controlled key. Exploitation required a malicious application on the device and the victim to complete an SSO authentication flow.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.1,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N",
  "os": [
    "Android"
  ],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147393",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-147393"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.com/esaqa/esaqa/security-advisories/-/blob/master/advisories/CVE-2026-147393.md",
      "host": "gitlab.com",
      "label": "gitlab.com"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.com/esaqa/psono/psono-app",
      "host": "gitlab.com",
      "label": "gitlab.com"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.com/esaqa/psono/psono-app/-/blob/v3.3.3/android/app/src/main/AndroidManifest.xml",
      "host": "gitlab.com",
      "label": "gitlab.com"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.com/esaqa/psono/psono-app/-/blob/v3.3.3/lib/services/user.dart",
      "host": "gitlab.com",
      "label": "gitlab.com"
    },
    {
      "kind": "reference",
      "url": "https://gitlab.com/esaqa/psono/psono-app/-/commit/7d924e5e3213e27bec19191b90f8427f116b4334",
      "host": "gitlab.com",
      "label": "gitlab.com"
    }
  ],
  "publishedAt": "2026-12-08T15:18:03.933Z",
  "updatedAt": "2026-12-11T19:18:05.430Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W50"
}
---

# Psono App for Android versions 1\.6\.1 through 3\.3\.3 received SAML and OIDC callbacks through the custom com\.psono\.psono URI scheme\.

- **ID**: CVE\-2026\-147393
- **危険度**: High（重要） (CVSS 7.1)
- **OS**: Android
- **公開**: 2026-12-08

## 原文

Psono App for Android versions 1\.6\.1 through 3\.3\.3 received SAML and OIDC callbacks through the custom com\.psono\.psono URI scheme\. Android does not provide exclusive ownership of custom URI schemes, so another installed application could register the same scheme and receive a callback containing the victim's valid SSO token identifier\. The login exchange accepted that identifier together with a caller\-generated session public key\. A malicious application that intercepted and redeemed the callback could therefore receive a Psono session for the victim's account encrypted to an attacker\-controlled key\. Exploitation required a malicious application on the device and the victim to complete an SSO authentication flow\.

## リンク

- [NVD CVE\-2026\-147393](<https://nvd.nist.gov/vuln/detail/CVE-2026-147393>)
- [gitlab\.com](<https://gitlab.com/esaqa/esaqa/security-advisories/-/blob/master/advisories/CVE-2026-147393.md>)
- [gitlab\.com](<https://gitlab.com/esaqa/psono/psono-app>)
- [gitlab\.com](<https://gitlab.com/esaqa/psono/psono-app/-/blob/v3.3.3/android/app/src/main/AndroidManifest.xml>)
- [gitlab\.com](<https://gitlab.com/esaqa/psono/psono-app/-/blob/v3.3.3/lib/services/user.dart>)
- [gitlab\.com](<https://gitlab.com/esaqa/psono/psono-app/-/commit/7d924e5e3213e27bec19191b90f8427f116b4334>)
