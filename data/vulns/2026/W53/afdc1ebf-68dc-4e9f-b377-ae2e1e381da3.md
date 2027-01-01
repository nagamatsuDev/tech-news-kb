---
{
  "uuid": "afdc1ebf-68dc-4e9f-b377-ae2e1e381da3",
  "ids": [
    "CVE-2026-52351"
  ],
  "title": "ILIAS before 9.20, 10 before 10.8 and 11 before 11.1 allows SQL injection in the MyStaff lists.",
  "summary": "ILIAS before 9.20, 10 before 10.8 and 11 before 11.1 allows SQL injection in the MyStaff lists. ilTable2GUI::determineOffsetAndOrder() takes the sort field from an attacker-controlled table navigation request parameter, for example myst_lu_table_nav, and the in_array($order, $this->sortable_fields) allowlist is only applied when that parameter is empty, so setting it bypasses the allowlist. The unvalidated value is then concatenated into the ORDER BY clause of raw queries in ilMStListUsers::getData(), ilMStListCourses::getData(), and ilMStListCompetencesSkills::getData(). This allows arbitrary database content to be read, including password hashes and active session identifiers from usr_data and usr_session, which enables takeover of an administrator session. Because the manipulated sort value is persisted in the session by storeProperty(), the injected ORDER BY keeps executing on subsequent requests. (ILIAS 8 is also affected.)",
  "titleJa": "ILIAS before Hg.20, 10 before 10.8, 11 before 11.1では、MyStaffリストにSQLの注入が可能になっている。",
  "summaryJa": "ilTable2GUI::generateOffsetAndOrder()は、攻撃者によって制御されるテーブルナビゲーション要求のパラメーターからソートフィールドを取り出す。例えばmyst_lu_table_navや、in_array($order, $this->sortable_fields)allowlistは、そのパラメータが空の場合にのみ適用されるため、allowlistをバイパスする。検証されていない値は、ilListUsers::getData()、ilListCourses::getData()、ilListCompetencesSkills::getData()の未処理クエリのODDER BYクラスに連結される。elListUsers::getData())。..:......",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.3,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:N/A:L",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-52351",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-52351"
    },
    {
      "kind": "patch",
      "url": "https://github.com/ILIAS-eLearning/ILIAS/commit/ca3210b0fed02daeff58c87055577a1ed759af9f",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ILIAS-eLearning/ILIAS/releases/tag/v10.8",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ILIAS-eLearning/ILIAS/releases/tag/v11.1",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/ILIAS-eLearning/ILIAS/releases/tag/v9.20",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://mantis.ilias.de/view.php?id=47691",
      "host": "mantis.ilias.de",
      "label": "mantis.ilias.de"
    },
    {
      "kind": "reference",
      "url": "https://turingpoint.de/advisories/tp-2026-005/",
      "host": "turingpoint.de",
      "label": "turingpoint.de"
    }
  ],
  "publishedAt": "2026-12-31T04:18:04.780Z",
  "updatedAt": "2026-12-31T04:18:04.950Z",
  "firstSeenAt": "2027-01-01T03:30:40.017Z",
  "week": "2026-W53"
}
---

# ILIAS before Hg\.20, 10 before 10\.8, 11 before 11\.1では、MyStaffリストにSQLの注入が可能になっている。

- **ID**: CVE\-2026\-52351
- **危険度**: Critical（緊急） (CVSS 9.3)
- **公開**: 2026-12-31

## 概要（機械翻訳）

ilTable2GUI\:\:generateOffsetAndOrder\(\)は、攻撃者によって制御されるテーブルナビゲーション要求のパラメーターからソートフィールドを取り出す。例えばmyst\_lu\_table\_navや、in\_array\(\$order, \$this\-&gt;sortable\_fields\)allowlistは、そのパラメータが空の場合にのみ適用されるため、allowlistをバイパスする。検証されていない値は、ilListUsers\:\:getData\(\)、ilListCourses\:\:getData\(\)、ilListCompetencesSkills\:\:getData\(\)の未処理クエリのODDER BYクラスに連結される。elListUsers\:\:getData\(\)\)。\.\.\:\.\.\.\.\.\.

## 原文

ILIAS before 9\.20, 10 before 10\.8 and 11 before 11\.1 allows SQL injection in the MyStaff lists\. ilTable2GUI\:\:determineOffsetAndOrder\(\) takes the sort field from an attacker\-controlled table navigation request parameter, for example myst\_lu\_table\_nav, and the in\_array\(\$order, \$this\-&gt;sortable\_fields\) allowlist is only applied when that parameter is empty, so setting it bypasses the allowlist\. The unvalidated value is then concatenated into the ORDER BY clause of raw queries in ilMStListUsers\:\:getData\(\), ilMStListCourses\:\:getData\(\), and ilMStListCompetencesSkills\:\:getData\(\)\. This allows arbitrary database content to be read, including password hashes and active session identifiers from usr\_data and usr\_session, which enables takeover of an administrator session\. Because the manipulated sort value is persisted in the session by storeProperty\(\), the injected ORDER BY keeps executing on subsequent requests\. \(ILIAS 8 is also affected\.\)

## リンク

- [NVD CVE\-2026\-52351](<https://nvd.nist.gov/vuln/detail/CVE-2026-52351>)
- [修正 \(github\.com\)](<https://github.com/ILIAS-eLearning/ILIAS/commit/ca3210b0fed02daeff58c87055577a1ed759af9f>)
- [github\.com](<https://github.com/ILIAS-eLearning/ILIAS/releases/tag/v10.8>)
- [github\.com](<https://github.com/ILIAS-eLearning/ILIAS/releases/tag/v11.1>)
- [github\.com](<https://github.com/ILIAS-eLearning/ILIAS/releases/tag/v9.20>)
- [mantis\.ilias\.de](<https://mantis.ilias.de/view.php?id=47691>)
- [turingpoint\.de](<https://turingpoint.de/advisories/tp-2026-005/>)
