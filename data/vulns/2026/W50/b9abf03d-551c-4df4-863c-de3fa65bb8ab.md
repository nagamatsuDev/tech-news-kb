---
{
  "uuid": "b9abf03d-551c-4df4-863c-de3fa65bb8ab",
  "ids": [
    "CVE-2026-149038",
    "GHSA-vwcw-r26r-22cc"
  ],
  "title": "Delegated django CMS administrators can take over superuser accounts",
  "summary": "## Summary When the CMS permission system is enabled (`CMS_PERMISSION = True`), a staff user who has been delegated user management rights can change the password of a **superuser** account through the \"Users (page)\" admin, and then log in as that superuser. This converts a scoped, delegated administrator into a full site administrator. ## Details django-cms builds a delegation hierarchy on top of Django's admin. `PageUserAdmin` restricts what a delegated administrator may see and do to the set of *subordinate* users returned by `cms.utils.permissions.get_subordinate_users()`. That function ha",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.2,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "PyPI",
      "name": "django-cms",
      "vulnerableRange": ">= 3.0, < 5.0.10",
      "fixedVersion": "5.0.10"
    }
  ],
  "sources": [
    "ghsa",
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/django-cms/django-cms/security/advisories/GHSA-vwcw-r26r-22cc",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149038",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149038"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-vwcw-r26r-22cc",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-vwcw-r26r-22cc"
    },
    {
      "kind": "patch",
      "url": "https://github.com/django-cms/django-cms/commit/190b435c02f52550590379f5dd3f256eceff6aae",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/django-cms/django-cms/commit/be0baa565572d82ca1290b22bb3ad5eb8129a347",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/django-cms/django-cms/pull/8758",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/django-cms/django-cms/releases/tag/5.0.10",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/django-cms/django-cms/releases/tag/5.1.1",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-09T00:46:30Z",
  "updatedAt": "2026-12-11T22:18:18.767Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W50"
}
---

# Delegated django CMS administrators can take over superuser accounts

- **ID**: CVE\-2026\-149038 / GHSA\-vwcw\-r26r\-22cc
- **危険度**: High（重要） (CVSS 7.2)
- **言語**: Python
- **パッケージ**: PyPI/django\-cms &gt;\= 3\.0, &lt; 5\.0\.10 → 5\.0\.10
- **公開**: 2026-12-09

## 原文

\#\# Summary When the CMS permission system is enabled \(\`CMS\_PERMISSION \= True\`\), a staff user who has been delegated user management rights can change the password of a \*\*superuser\*\* account through the "Users \(page\)" admin, and then log in as that superuser\. This converts a scoped, delegated administrator into a full site administrator\. \#\# Details django\-cms builds a delegation hierarchy on top of Django's admin\. \`PageUserAdmin\` restricts what a delegated administrator may see and do to the set of \*subordinate\* users returned by \`cms\.utils\.permissions\.get\_subordinate\_users\(\)\`\. That function ha

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/django-cms/django-cms/security/advisories/GHSA-vwcw-r26r-22cc>)
- [NVD CVE\-2026\-149038](<https://nvd.nist.gov/vuln/detail/CVE-2026-149038>)
- [GitHub Advisory GHSA\-vwcw\-r26r\-22cc](<https://github.com/advisories/GHSA-vwcw-r26r-22cc>)
- [修正 \(github\.com\)](<https://github.com/django-cms/django-cms/commit/190b435c02f52550590379f5dd3f256eceff6aae>)
- [修正 \(github\.com\)](<https://github.com/django-cms/django-cms/commit/be0baa565572d82ca1290b22bb3ad5eb8129a347>)
- [修正 \(github\.com\)](<https://github.com/django-cms/django-cms/pull/8758>)
- [github\.com](<https://github.com/django-cms/django-cms/releases/tag/5.0.10>)
- [github\.com](<https://github.com/django-cms/django-cms/releases/tag/5.1.1>)
