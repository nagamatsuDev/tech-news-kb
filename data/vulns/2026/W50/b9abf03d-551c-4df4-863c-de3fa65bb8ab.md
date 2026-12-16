---
{
  "uuid": "b9abf03d-551c-4df4-863c-de3fa65bb8ab",
  "ids": [
    "CVE-2026-149038",
    "GHSA-vwcw-r26r-22cc"
  ],
  "title": "django CMS is an easy-to-use and developer-friendly enterprise content management system powered by Django.",
  "summary": "django CMS is an easy-to-use and developer-friendly enterprise content management system powered by Django. From 3.0 until 5.0.10 and 5.1.1, with CMS_PERMISSION = True, an authenticated staff user holding cms.change_pageuser and GlobalPagePermission(can_change_permissions=True), or an equivalent PagePermission above the target's level, can manage a superuser account registered as a PageUser. In cms/utils/permissions.py, get_subordinate_users() includes superusers in the delegated administrator's subordinate queryset, including when ROOT_USER_LEVEL returns all users. PageUserAdmin in cms/admin/useradmin.py consequently allows the superuser to be resolved for user management. Although the edit form makes is_superuser read-only for non-superusers, the separate UserAdmin.user_change_password() endpoint relies on has_change_permission() and allows the delegated administrator to reset the superuser's password and take over the account. The same authorization error permits changing the victim's username or email address, enabling another takeover route through password reset. Accounts created only with createsuperuser and not registered as PageUser rows are not exposed. Successful exploitation grants full Django administration over CMS content and other registered applications, affecting confidentiality, integrity and availability. This issue is fixed in 5.0.10 and 5.1.1.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.2,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [],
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
  "updatedAt": "2026-12-16T04:17:48.070Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W50"
}
---

# django CMS is an easy\-to\-use and developer\-friendly enterprise content management system powered by Django\.

- **ID**: CVE\-2026\-149038 / GHSA\-vwcw\-r26r\-22cc
- **危険度**: High（重要） (CVSS 7.2)
- **言語**: Python
- **公開**: 2026-12-09

## 原文

django CMS is an easy\-to\-use and developer\-friendly enterprise content management system powered by Django\. From 3\.0 until 5\.0\.10 and 5\.1\.1, with CMS\_PERMISSION \= True, an authenticated staff user holding cms\.change\_pageuser and GlobalPagePermission\(can\_change\_permissions\=True\), or an equivalent PagePermission above the target's level, can manage a superuser account registered as a PageUser\. In cms/utils/permissions\.py, get\_subordinate\_users\(\) includes superusers in the delegated administrator's subordinate queryset, including when ROOT\_USER\_LEVEL returns all users\. PageUserAdmin in cms/admin/useradmin\.py consequently allows the superuser to be resolved for user management\. Although the edit form makes is\_superuser read\-only for non\-superusers, the separate UserAdmin\.user\_change\_password\(\) endpoint relies on has\_change\_permission\(\) and allows the delegated administrator to reset the superuser's password and take over the account\. The same authorization error permits changing the victim's username or email address, enabling another takeover route through password reset\. Accounts created only with createsuperuser and not registered as PageUser rows are not exposed\. Successful exploitation grants full Django administration over CMS content and other registered applications, affecting confidentiality, integrity and availability\. This issue is fixed in 5\.0\.10 and 5\.1\.1\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/django-cms/django-cms/security/advisories/GHSA-vwcw-r26r-22cc>)
- [NVD CVE\-2026\-149038](<https://nvd.nist.gov/vuln/detail/CVE-2026-149038>)
- [GitHub Advisory GHSA\-vwcw\-r26r\-22cc](<https://github.com/advisories/GHSA-vwcw-r26r-22cc>)
- [修正 \(github\.com\)](<https://github.com/django-cms/django-cms/commit/190b435c02f52550590379f5dd3f256eceff6aae>)
- [修正 \(github\.com\)](<https://github.com/django-cms/django-cms/commit/be0baa565572d82ca1290b22bb3ad5eb8129a347>)
- [修正 \(github\.com\)](<https://github.com/django-cms/django-cms/pull/8758>)
- [github\.com](<https://github.com/django-cms/django-cms/releases/tag/5.0.10>)
- [github\.com](<https://github.com/django-cms/django-cms/releases/tag/5.1.1>)
