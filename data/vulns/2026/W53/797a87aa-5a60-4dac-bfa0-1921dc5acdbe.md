---
{
  "uuid": "797a87aa-5a60-4dac-bfa0-1921dc5acdbe",
  "ids": [
    "CVE-2026-163508"
  ],
  "title": "sos-matlab before 0.20.5 contains a code injection vulnerability in _Matlab_repr() that emits Python repr() strings into MATLAB or Octave...",
  "summary": "sos-matlab before 0.20.5 contains a code injection vulnerability in _Matlab_repr() that emits Python repr() strings into MATLAB or Octave assignments executed by get_vars(). Attackers controlling string data containing both quote kinds can break out of single-quoted literals when transferred with %get, executing code and shell commands via system() as the notebook user.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.8,
  "cvssVector": "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-163508",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-163508"
    },
    {
      "kind": "patch",
      "url": "https://github.com/vatlab/sos-matlab/commit/218c22eca05fe0a0593216fd06e5dde469aca212",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/vatlab/sos-matlab/blob/v0.20.4/src/sos_matlab/kernel.py#L115-L121",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/vatlab/sos-matlab/blob/v0.20.4/src/sos_matlab/kernel.py#L48-L68",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/vatlab/sos-matlab/issues/20",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/vatlab/sos-matlab/releases/tag/v0.20.5",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/sos-matlab-before-0.20.5-code-injection-via-get-variable-transfer",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-31T13:18:03.777Z",
  "updatedAt": "2026-12-31T13:18:03.777Z",
  "firstSeenAt": "2027-01-01T03:30:40.017Z",
  "week": "2026-W53"
}
---

# sos\-matlab before 0\.20\.5 contains a code injection vulnerability in \_Matlab\_repr\(\) that emits Python repr\(\) strings into MATLAB or Octave\.\.\.

- **ID**: CVE\-2026\-163508
- **危険度**: High（重要） (CVSS 7.8)
- **言語**: Python
- **公開**: 2026-12-31

## 原文

sos\-matlab before 0\.20\.5 contains a code injection vulnerability in \_Matlab\_repr\(\) that emits Python repr\(\) strings into MATLAB or Octave assignments executed by get\_vars\(\)\. Attackers controlling string data containing both quote kinds can break out of single\-quoted literals when transferred with %get, executing code and shell commands via system\(\) as the notebook user\.

## リンク

- [NVD CVE\-2026\-163508](<https://nvd.nist.gov/vuln/detail/CVE-2026-163508>)
- [修正 \(github\.com\)](<https://github.com/vatlab/sos-matlab/commit/218c22eca05fe0a0593216fd06e5dde469aca212>)
- [github\.com](<https://github.com/vatlab/sos-matlab/blob/v0.20.4/src/sos_matlab/kernel.py#L115-L121>)
- [github\.com](<https://github.com/vatlab/sos-matlab/blob/v0.20.4/src/sos_matlab/kernel.py#L48-L68>)
- [github\.com](<https://github.com/vatlab/sos-matlab/issues/20>)
- [github\.com](<https://github.com/vatlab/sos-matlab/releases/tag/v0.20.5>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/sos-matlab-before-0.20.5-code-injection-via-get-variable-transfer>)
