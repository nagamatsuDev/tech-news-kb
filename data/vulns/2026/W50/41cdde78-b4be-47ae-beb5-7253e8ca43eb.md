---
{
  "uuid": "41cdde78-b4be-47ae-beb5-7253e8ca43eb",
  "ids": [
    "CVE-2026-97653"
  ],
  "title": "The Frontend Admin by DynamiApps plugin for WordPress is vulnerable to privilege escalation in all versions up to, and including, 3.30.4 ...",
  "summary": "The Frontend Admin by DynamiApps plugin for WordPress is vulnerable to privilege escalation in all versions up to, and including, 3.30.4 This is due to a missing capability check in the add_user path of the ActionUser::run() function, which allows unauthenticated attackers to create arbitrary new WordPress user accounts and immediately obtain an authenticated session via wp_set_auth_cookie(), effectively gaining unauthorized access to the site. This makes it possible for unauthenticated attackers to register as a new user on the site. Exploitation requires a publicly accessible new-user registration form configured with who_can_see=all and login_user=true to exist on the affected site.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-97653",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-97653"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.29.13/main/frontend/forms/actions/user.php#L509",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.29.13/main/frontend/forms/actions/user.php#L597",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.29.13/main/frontend/forms/classes/display.php%3A1834",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.29.13/main/frontend/forms/classes/submit.php#L125",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://www.wordfence.com/threat-intel/vulnerabilities/id/dbc84889-e473-4302-a5a0-fe76fdeba263?source=cve",
      "host": "www.wordfence.com",
      "label": "www.wordfence.com"
    }
  ],
  "publishedAt": "2026-12-09T12:17:25.390Z",
  "updatedAt": "2026-12-09T21:41:56.010Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# The Frontend Admin by DynamiApps plugin for WordPress is vulnerable to privilege escalation in all versions up to, and including, 3\.30\.4 \.\.\.

- **ID**: CVE\-2026\-97653
- **危険度**: High（重要） (CVSS 8.1)
- **言語**: PHP
- **公開**: 2026-12-09

## 原文

The Frontend Admin by DynamiApps plugin for WordPress is vulnerable to privilege escalation in all versions up to, and including, 3\.30\.4 This is due to a missing capability check in the add\_user path of the ActionUser\:\:run\(\) function, which allows unauthenticated attackers to create arbitrary new WordPress user accounts and immediately obtain an authenticated session via wp\_set\_auth\_cookie\(\), effectively gaining unauthorized access to the site\. This makes it possible for unauthenticated attackers to register as a new user on the site\. Exploitation requires a publicly accessible new\-user registration form configured with who\_can\_see\=all and login\_user\=true to exist on the affected site\.

## リンク

- [NVD CVE\-2026\-97653](<https://nvd.nist.gov/vuln/detail/CVE-2026-97653>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.29.13/main/frontend/forms/actions/user.php#L509>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.29.13/main/frontend/forms/actions/user.php#L597>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.29.13/main/frontend/forms/classes/display.php%3A1834>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/acf-frontend-form-element/tags/3.29.13/main/frontend/forms/classes/submit.php#L125>)
- [www\.wordfence\.com](<https://www.wordfence.com/threat-intel/vulnerabilities/id/dbc84889-e473-4302-a5a0-fe76fdeba263?source=cve>)
