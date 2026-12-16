---
{
  "uuid": "97fecbcf-d1c9-4ad0-bc83-f8d21a5e6dde",
  "ids": [
    "CVE-2026-18913"
  ],
  "title": "Software installed and run as a non-privileged user may conduct improper GPU system calls through the kernel module interface.",
  "summary": "Software installed and run as a non-privileged user may conduct improper GPU system calls through the kernel module interface. Under misuse of the interface, concurrent destruction of related driver resources can corrupt a shared reference count, leading to a double-free of kernel memory and potential kernel memory corruption.\n\n\n\nThe product contains a concurrent code sequence that requires temporary, exclusive access to a shared resource, but a timing window exists in which the shared resource can be modified by another code sequence operating concurrently. This allows a shared reference count to be decremented incorrectly, resulting in the same memory being released twice and leading to memory corruption.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7,
  "cvssVector": "CVSS:3.1/AV:L/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-18913",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-18913"
    },
    {
      "kind": "reference",
      "url": "https://www.imaginationtech.com/gpu-driver-vulnerabilities/",
      "host": "www.imaginationtech.com",
      "label": "www.imaginationtech.com"
    }
  ],
  "publishedAt": "2026-12-11T03:20:27.060Z",
  "updatedAt": "2026-12-15T19:19:39.350Z",
  "firstSeenAt": "2026-12-16T10:03:51.754Z",
  "week": "2026-W50"
}
---

# Software installed and run as a non\-privileged user may conduct improper GPU system calls through the kernel module interface\.

- **ID**: CVE\-2026\-18913
- **危険度**: High（重要） (CVSS 7.0)
- **公開**: 2026-12-11

## 原文

Software installed and run as a non\-privileged user may conduct improper GPU system calls through the kernel module interface\. Under misuse of the interface, concurrent destruction of related driver resources can corrupt a shared reference count, leading to a double\-free of kernel memory and potential kernel memory corruption\.
  
The product contains a concurrent code sequence that requires temporary, exclusive access to a shared resource, but a timing window exists in which the shared resource can be modified by another code sequence operating concurrently\. This allows a shared reference count to be decremented incorrectly, resulting in the same memory being released twice and leading to memory corruption\.

## リンク

- [NVD CVE\-2026\-18913](<https://nvd.nist.gov/vuln/detail/CVE-2026-18913>)
- [www\.imaginationtech\.com](<https://www.imaginationtech.com/gpu-driver-vulnerabilities/>)
