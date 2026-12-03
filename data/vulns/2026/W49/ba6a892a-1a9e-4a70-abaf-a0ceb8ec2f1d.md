---
{
  "uuid": "ba6a892a-1a9e-4a70-abaf-a0ceb8ec2f1d",
  "ids": [
    "CVE-2026-141556",
    "GHSA-5gvf-7wqf-r4cv"
  ],
  "title": "lxml_html_clean: Cleaner(safe_attrs_only=False) keeps javascript: in iframe srcdoc and SVG animation values",
  "summary": "## Summary When `safe_attrs_only=False`, the Cleaner still tries to remove JavaScript (`javascript=True` is the default): it deletes `on*` attributes (`lxml_html_clean/clean.py:381-389` in 0.4.6) and blanks `javascript:` URLs through `doc.rewrite_links(self._remove_javascript_link)` (`clean.py:390`). `rewrite_links` only visits the attributes listed in `lxml.html.defs.link_attrs`, and two kinds of attributes that can carry script are not on that list: 1. `srcdoc` on `<iframe>`. Its value is a complete HTML document that the browser renders inside the frame. With `host_whitelist` set, the `<ifr",
  "translation": "none",
  "severity": "medium",
  "cvssScore": 4.7,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:C/C:L/I:L/A:N",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "PyPI",
      "name": "lxml-html-clean",
      "vulnerableRange": "<= 0.4.6",
      "fixedVersion": "0.4.7"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/fedora-python/lxml_html_clean/security/advisories/GHSA-5gvf-7wqf-r4cv",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141556",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-141556"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-5gvf-7wqf-r4cv",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-5gvf-7wqf-r4cv"
    },
    {
      "kind": "patch",
      "url": "https://github.com/fedora-python/lxml_html_clean/commit/883db209e04222a1959f7773f5bde1da0224fbe1",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/fedora-python/lxml_html_clean/releases/tag/0.4.7",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-03T02:41:48Z",
  "updatedAt": "2026-12-03T02:41:51Z",
  "firstSeenAt": "2026-12-03T21:58:32.658Z",
  "week": "2026-W49"
}
---

# lxml\_html\_clean\: Cleaner\(safe\_attrs\_only\=False\) keeps javascript\: in iframe srcdoc and SVG animation values

- **ID**: CVE\-2026\-141556 / GHSA\-5gvf\-7wqf\-r4cv
- **危険度**: Medium（警告） (CVSS 4.7)
- **言語**: Python
- **パッケージ**: PyPI/lxml\-html\-clean &lt;\= 0\.4\.6 → 0\.4\.7
- **公開**: 2026-12-03

## 原文

\#\# Summary When \`safe\_attrs\_only\=False\`, the Cleaner still tries to remove JavaScript \(\`javascript\=True\` is the default\)\: it deletes \`on\*\` attributes \(\`lxml\_html\_clean/clean\.py\:381\-389\` in 0\.4\.6\) and blanks \`javascript\:\` URLs through \`doc\.rewrite\_links\(self\.\_remove\_javascript\_link\)\` \(\`clean\.py\:390\`\)\. \`rewrite\_links\` only visits the attributes listed in \`lxml\.html\.defs\.link\_attrs\`, and two kinds of attributes that can carry script are not on that list\: 1\. \`srcdoc\` on \`&lt;iframe&gt;\`\. Its value is a complete HTML document that the browser renders inside the frame\. With \`host\_whitelist\` set, the \`&lt;ifr

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/fedora-python/lxml_html_clean/security/advisories/GHSA-5gvf-7wqf-r4cv>)
- [NVD CVE\-2026\-141556](<https://nvd.nist.gov/vuln/detail/CVE-2026-141556>)
- [GitHub Advisory GHSA\-5gvf\-7wqf\-r4cv](<https://github.com/advisories/GHSA-5gvf-7wqf-r4cv>)
- [修正 \(github\.com\)](<https://github.com/fedora-python/lxml_html_clean/commit/883db209e04222a1959f7773f5bde1da0224fbe1>)
- [github\.com](<https://github.com/fedora-python/lxml_html_clean/releases/tag/0.4.7>)
