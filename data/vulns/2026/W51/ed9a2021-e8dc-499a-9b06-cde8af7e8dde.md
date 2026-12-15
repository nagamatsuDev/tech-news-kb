---
{
  "uuid": "ed9a2021-e8dc-499a-9b06-cde8af7e8dde",
  "ids": [
    "CVE-2026-131910"
  ],
  "title": "Improper Neutralization of Directives in Dynamically Evaluated Code (Eval Injection) vulnerability in ktn_code in inaka katana_code allow...",
  "summary": "Improper Neutralization of Directives in Dynamically Evaluated Code (Eval Injection) vulnerability in ktn_code in inaka katana_code allows an attacker who controls text passed to ktn_code:consult/1 to run arbitrary code as the user of the calling application.\n\nktn_code:consult/1 in src/ktn_code.erl is documented as \"Like file:consult/1 but for strings and binaries\". It parses every dot-terminated form as Erlang expressions and evaluates them with erl_eval:exprs/2, so a call such as os:cmd/1 in the input runs. elvis_core passes each analysed rebar.config to this function in elvis_project:get_deps/1 for the no_branch_deps and protocol_for_deps rules of the rebar_config ruleset. A rebar.config in a linted project can thus run code during the lint, including through the elvis command line tool. The lint run completes normally.\n\nThis issue affects katana_code: from 0.0.1 before 2.6.0.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.1,
  "cvssVector": "CVSS:4.0/AV:L/AC:L/AT:P/PR:N/UI:A/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-131910",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-131910"
    },
    {
      "kind": "patch",
      "url": "https://github.com/inaka/katana-code/commit/812320131345cf32743babfa04a700b31f261a71",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/inaka/katana-code/commit/ad4922cdbbb8253614c416d1ad2cae7105c73d14",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://cna.erlef.org/cves/CVE-2026-131910.html",
      "host": "cna.erlef.org",
      "label": "cna.erlef.org"
    },
    {
      "kind": "reference",
      "url": "https://github.com/inaka/katana-code/issues/116",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://osv.dev/vulnerability/EEF-CVE-2026-131910",
      "host": "osv.dev",
      "label": "osv.dev"
    }
  ],
  "publishedAt": "2026-12-15T06:20:19.260Z",
  "updatedAt": "2026-12-15T15:17:59.317Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# Improper Neutralization of Directives in Dynamically Evaluated Code \(Eval Injection\) vulnerability in ktn\_code in inaka katana\_code allow\.\.\.

- **ID**: CVE\-2026\-131910
- **危険度**: High（重要） (CVSS 7.1)
- **公開**: 2026-12-15

## 原文

Improper Neutralization of Directives in Dynamically Evaluated Code \(Eval Injection\) vulnerability in ktn\_code in inaka katana\_code allows an attacker who controls text passed to ktn\_code\:consult/1 to run arbitrary code as the user of the calling application\.
  
ktn\_code\:consult/1 in src/ktn\_code\.erl is documented as "Like file\:consult/1 but for strings and binaries"\. It parses every dot\-terminated form as Erlang expressions and evaluates them with erl\_eval\:exprs/2, so a call such as os\:cmd/1 in the input runs\. elvis\_core passes each analysed rebar\.config to this function in elvis\_project\:get\_deps/1 for the no\_branch\_deps and protocol\_for\_deps rules of the rebar\_config ruleset\. A rebar\.config in a linted project can thus run code during the lint, including through the elvis command line tool\. The lint run completes normally\.
  
This issue affects katana\_code\: from 0\.0\.1 before 2\.6\.0\.

## リンク

- [NVD CVE\-2026\-131910](<https://nvd.nist.gov/vuln/detail/CVE-2026-131910>)
- [修正 \(github\.com\)](<https://github.com/inaka/katana-code/commit/812320131345cf32743babfa04a700b31f261a71>)
- [修正 \(github\.com\)](<https://github.com/inaka/katana-code/commit/ad4922cdbbb8253614c416d1ad2cae7105c73d14>)
- [cna\.erlef\.org](<https://cna.erlef.org/cves/CVE-2026-131910.html>)
- [github\.com](<https://github.com/inaka/katana-code/issues/116>)
- [osv\.dev](<https://osv.dev/vulnerability/EEF-CVE-2026-131910>)
