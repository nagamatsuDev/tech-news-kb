---
{
  "uuid": "04ab58d7-dded-4ff6-bc7e-de9a95be49ad",
  "ids": [
    "CVE-2026-158229"
  ],
  "title": "Incorrect Authorization in the control plane POST /sts/token handler (HandleSTSToken and resolveEgressAudience in internal/controlplane/s...",
  "summary": "Incorrect Authorization in the control plane POST /sts/token handler (HandleSTSToken and resolveEgressAudience in internal/controlplane/sts.go) in Google Agent Mesh (github.com/google/agentmesh) versions v0.1.0-rc.9 through v0.2.0 (fixed in v0.3.0). When an egress destination pinned no audience, resolveEgressAudience accepted the caller-supplied audience verbatim, including an audience pinned for a different brokered destination (such as a GCP Workload Identity Pool provider or sts.amazonaws.com). An enrolled node authorized for a broker-less destination could mint a signed border JWT accepted by another destination's cloud IAM trust policy, bypassing served_by, task attenuation, and standing policy for that destination. Fixed in v0.3.0 by deriving the border JWT audience exclusively from egress policy and rejecting any request whose requested or default audience conflicts with another destination's pinned audience.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.6,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/google/agentmesh/security/advisories/GHSA-gwq9-733j-cg85",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-158229",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-158229"
    },
    {
      "kind": "patch",
      "url": "https://github.com/google/agentmesh/commit/3e0ef50f74d088dbc4f787948a1ca08beec8a252",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/google/agentmesh/releases/tag/v0.3.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-23T21:18:42.513Z",
  "updatedAt": "2026-12-23T21:18:42.513Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# Incorrect Authorization in the control plane POST /sts/token handler \(HandleSTSToken and resolveEgressAudience in internal/controlplane/s\.\.\.

- **ID**: CVE\-2026\-158229
- **危険度**: High（重要） (CVSS 8.6)
- **公開**: 2026-12-23

## 原文

Incorrect Authorization in the control plane POST /sts/token handler \(HandleSTSToken and resolveEgressAudience in internal/controlplane/sts\.go\) in Google Agent Mesh \(github\.com/google/agentmesh\) versions v0\.1\.0\-rc\.9 through v0\.2\.0 \(fixed in v0\.3\.0\)\. When an egress destination pinned no audience, resolveEgressAudience accepted the caller\-supplied audience verbatim, including an audience pinned for a different brokered destination \(such as a GCP Workload Identity Pool provider or sts\.amazonaws\.com\)\. An enrolled node authorized for a broker\-less destination could mint a signed border JWT accepted by another destination's cloud IAM trust policy, bypassing served\_by, task attenuation, and standing policy for that destination\. Fixed in v0\.3\.0 by deriving the border JWT audience exclusively from egress policy and rejecting any request whose requested or default audience conflicts with another destination's pinned audience\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/google/agentmesh/security/advisories/GHSA-gwq9-733j-cg85>)
- [NVD CVE\-2026\-158229](<https://nvd.nist.gov/vuln/detail/CVE-2026-158229>)
- [修正 \(github\.com\)](<https://github.com/google/agentmesh/commit/3e0ef50f74d088dbc4f787948a1ca08beec8a252>)
- [github\.com](<https://github.com/google/agentmesh/releases/tag/v0.3.0>)
