---
{
  "uuid": "5d277b7a-7caa-4ba1-81db-efc5641edcc4",
  "ids": [
    "CVE-2026-152995"
  ],
  "title": "Docker Desktop Enhanced Container Isolation (ECI) left sensitive VM device nodes world-readable and writable.",
  "summary": "Docker Desktop Enhanced Container Isolation (ECI) left sensitive VM device nodes world-readable and writable. An attacker in an ECI container given a VM block device, through privileged mode or an explicit device mapping, could read or modify shared VM storage, exposing other containers' data or corrupting the disk. Docker Desktop 4.38.0 through versions before 4.103.0 are affected on LinuxKit-based backends. WSL2 is unaffected.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.3,
  "cvssVector": "CVSS:4.0/AV:L/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-152995",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-152995"
    },
    {
      "kind": "reference",
      "url": "https://docs.docker.com/desktop/release-notes/#41030",
      "host": "docs.docker.com",
      "label": "docs.docker.com"
    }
  ],
  "publishedAt": "2026-12-16T21:22:18.680Z",
  "updatedAt": "2026-12-16T21:22:18.680Z",
  "firstSeenAt": "2026-12-17T02:59:16.056Z",
  "week": "2026-W51"
}
---

# Docker Desktop Enhanced Container Isolation \(ECI\) left sensitive VM device nodes world\-readable and writable\.

- **ID**: CVE\-2026\-152995
- **危険度**: High（重要） (CVSS 7.3)
- **公開**: 2026-12-16

## 原文

Docker Desktop Enhanced Container Isolation \(ECI\) left sensitive VM device nodes world\-readable and writable\. An attacker in an ECI container given a VM block device, through privileged mode or an explicit device mapping, could read or modify shared VM storage, exposing other containers' data or corrupting the disk\. Docker Desktop 4\.38\.0 through versions before 4\.103\.0 are affected on LinuxKit\-based backends\. WSL2 is unaffected\.

## リンク

- [NVD CVE\-2026\-152995](<https://nvd.nist.gov/vuln/detail/CVE-2026-152995>)
- [docs\.docker\.com](<https://docs.docker.com/desktop/release-notes/#41030>)
