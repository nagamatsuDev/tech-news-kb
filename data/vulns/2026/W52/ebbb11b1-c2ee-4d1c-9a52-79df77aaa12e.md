---
{
  "uuid": "ebbb11b1-c2ee-4d1c-9a52-79df77aaa12e",
  "ids": [
    "CVE-2026-78120"
  ],
  "title": "In HAProxy through 3.4.2, an out-of-bounds write occurs because sample converters advance the sample's data pointer (smp->data.u.str.area...",
  "summary": "In HAProxy through 3.4.2, an out-of-bounds write occurs because sample converters advance the sample's data pointer (smp->data.u.str.area) without decrementing the recorded buffer capacity (smp->data.u.str.size), leaving stale metadata that overstates the true residual allocation. When such a shifted sample is consumed as a larger binary stick-table key, smp_to_stkey() trusts the inflated capacity and skips duplication before zero-padding, producing a remotely triggerable heap out-of-bounds write. This can lead to a Denial of Service (DoS) attack vector for servers with this possible configuration. This affects eth.data/eth.src/ip.data in 3.4.x only (and does not affect any HAProxy Enterprise versions); bytes() in 3.0 through 3.4.x (3.0 through 3.3 for HAProxy Enterprise); and ltrim() across all supported versions (2.6 through 3.3 for HAProxy Enterprise)",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:N/I:L/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-78120",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-78120"
    },
    {
      "kind": "reference",
      "url": "https://drive.google.com/file/d/1MUdTeYf_fJPYGI9Sq4eYItIcyHHifug8/view?usp=sharing",
      "host": "drive.google.com",
      "label": "drive.google.com"
    }
  ],
  "publishedAt": "2026-12-26T05:20:00.170Z",
  "updatedAt": "2026-12-26T05:20:00.170Z",
  "firstSeenAt": "2026-12-27T02:13:43.985Z",
  "week": "2026-W52"
}
---

# In HAProxy through 3\.4\.2, an out\-of\-bounds write occurs because sample converters advance the sample's data pointer \(smp\-&gt;data\.u\.str\.area\.\.\.

- **ID**: CVE\-2026\-78120
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-26

## 原文

In HAProxy through 3\.4\.2, an out\-of\-bounds write occurs because sample converters advance the sample's data pointer \(smp\-&gt;data\.u\.str\.area\) without decrementing the recorded buffer capacity \(smp\-&gt;data\.u\.str\.size\), leaving stale metadata that overstates the true residual allocation\. When such a shifted sample is consumed as a larger binary stick\-table key, smp\_to\_stkey\(\) trusts the inflated capacity and skips duplication before zero\-padding, producing a remotely triggerable heap out\-of\-bounds write\. This can lead to a Denial of Service \(DoS\) attack vector for servers with this possible configuration\. This affects eth\.data/eth\.src/ip\.data in 3\.4\.x only \(and does not affect any HAProxy Enterprise versions\); bytes\(\) in 3\.0 through 3\.4\.x \(3\.0 through 3\.3 for HAProxy Enterprise\); and ltrim\(\) across all supported versions \(2\.6 through 3\.3 for HAProxy Enterprise\)

## リンク

- [NVD CVE\-2026\-78120](<https://nvd.nist.gov/vuln/detail/CVE-2026-78120>)
- [drive\.google\.com](<https://drive.google.com/file/d/1MUdTeYf_fJPYGI9Sq4eYItIcyHHifug8/view?usp=sharing>)
