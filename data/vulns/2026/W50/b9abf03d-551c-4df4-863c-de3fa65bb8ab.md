---
{
  "uuid": "b9abf03d-551c-4df4-863c-de3fa65bb8ab",
  "ids": [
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
    },
    {
      "ecosystem": "PyPI",
      "name": "django-cms",
      "vulnerableRange": ">= 5.1.0, < 5.1.1",
      "fixedVersion": "5.1.1"
    }
  ],
  "sources": [
    "ghsa"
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
      "url": "https://github.com/advisories/GHSA-vwcw-r26r-22cc",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-vwcw-r26r-22cc"
    },
    {
      "kind": "patch",
      "url": "https://github.com/django-cms/django-cms/commit/be0baa565572d82ca1290b22bb3ad5eb8129a347",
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
  "updatedAt": "2026-12-09T00:46:33Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W50"
}
---

# Delegated django CMS administrators can take over superuser accounts

- **ID**: GHSA\-vwcw\-r26r\-22cc
- **危険度**: High（重要） (CVSS 7.2)
- **言語**: Python
- **パッケージ**: PyPI/django\-cms &gt;\= 3\.0, &lt; 5\.0\.10 → 5\.0\.10, PyPI/django\-cms &gt;\= 5\.1\.0, &lt; 5\.1\.1 → 5\.1\.1
- **公開**: 2026-12-09

## 原文

\#\# Summary When the CMS permission system is enabled \(\`CMS\_PERMISSION \= True\`\), a staff user who has been delegated user management rights can change the password of a \*\*superuser\*\* account through the "Users \(page\)" admin, and then log in as that superuser\. This converts a scoped, delegated administrator into a full site administrator\. \#\# Details django\-cms builds a delegation hierarchy on top of Django's admin\. \`PageUserAdmin\` restricts what a delegated administrator may see and do to the set of \*subordinate\* users returned by \`cms\.utils\.permissions\.get\_subordinate\_users\(\)\`\. That function ha

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/django-cms/django-cms/security/advisories/GHSA-vwcw-r26r-22cc>)
- [GitHub Advisory GHSA\-vwcw\-r26r\-22cc](<https://github.com/advisories/GHSA-vwcw-r26r-22cc>)
- [修正 \(github\.com\)](<https://github.com/django-cms/django-cms/commit/be0baa565572d82ca1290b22bb3ad5eb8129a347>)
- [github\.com](<https://github.com/django-cms/django-cms/releases/tag/5.0.10>)
- [github\.com](<https://github.com/django-cms/django-cms/releases/tag/5.1.1>)
