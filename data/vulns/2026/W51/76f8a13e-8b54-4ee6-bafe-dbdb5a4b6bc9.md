---
{
  "uuid": "76f8a13e-8b54-4ee6-bafe-dbdb5a4b6bc9",
  "ids": [
    "CVE-2026-112929"
  ],
  "title": "The PTP stack in subsys/net/lib/ptp allocates one TLV container from the fixed-size tlv_slab (default 2 * CONFIG_PTP_MSG_POLL_SIZE = 20 b...",
  "summary": "The PTP stack in subsys/net/lib/ptp allocates one TLV container from the fixed-size tlv_slab (default 2 * CONFIG_PTP_MSG_POLL_SIZE = 20 blocks) for every TLV of a received message. ptp_tlv_alloc() called k_mem_slab_alloc() with K_FOREVER, so when the slab ran out the caller blocked rather than receiving NULL. The caller is the PTP thread, which is the only thread that returns containers to the slab, so it deadlocks on itself.\n\nmsg_tlv_post_recv() allocates the containers while it walks the TLV suffix, before the message's overall length or contents are validated. An unauthenticated remote attacker can send one PTP message carrying more zero-length TLVs than there are free containers (about 21 TLVs, roughly 84 bytes, with default configuration). The message can be sent over UDP to ports 319/320, since the socket is bound to INADDR_ANY, or as an IEEE 802.3 PTP frame.\n\nThe PTP thread then blocks permanently. Time synchronization and all PTP message handling stop until the device is rebooted. There is no memory corruption or information disclosure. The fix allocates with K_NO_WAIT, so an oversized message is rejected with -ENOMEM and its containers are released.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H",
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
      "url": "https://github.com/zephyrproject-rtos/zephyr/security/advisories/GHSA-jq99-9864-8c8v",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-112929",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-112929"
    },
    {
      "kind": "patch",
      "url": "https://github.com/zephyrproject-rtos/zephyr/commit/34a773a6049a01e273514f3f675cf1283be4d66d",
      "host": "github.com",
      "label": "修正 (github.com)"
    }
  ],
  "publishedAt": "2026-12-14T23:17:47.777Z",
  "updatedAt": "2026-12-15T15:17:55.460Z",
  "firstSeenAt": "2026-12-15T16:24:02.368Z",
  "week": "2026-W51"
}
---

# The PTP stack in subsys/net/lib/ptp allocates one TLV container from the fixed\-size tlv\_slab \(default 2 \* CONFIG\_PTP\_MSG\_POLL\_SIZE \= 20 b\.\.\.

- **ID**: CVE\-2026\-112929
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-14

## 原文

The PTP stack in subsys/net/lib/ptp allocates one TLV container from the fixed\-size tlv\_slab \(default 2 \* CONFIG\_PTP\_MSG\_POLL\_SIZE \= 20 blocks\) for every TLV of a received message\. ptp\_tlv\_alloc\(\) called k\_mem\_slab\_alloc\(\) with K\_FOREVER, so when the slab ran out the caller blocked rather than receiving NULL\. The caller is the PTP thread, which is the only thread that returns containers to the slab, so it deadlocks on itself\.
  
msg\_tlv\_post\_recv\(\) allocates the containers while it walks the TLV suffix, before the message's overall length or contents are validated\. An unauthenticated remote attacker can send one PTP message carrying more zero\-length TLVs than there are free containers \(about 21 TLVs, roughly 84 bytes, with default configuration\)\. The message can be sent over UDP to ports 319/320, since the socket is bound to INADDR\_ANY, or as an IEEE 802\.3 PTP frame\.
  
The PTP thread then blocks permanently\. Time synchronization and all PTP message handling stop until the device is rebooted\. There is no memory corruption or information disclosure\. The fix allocates with K\_NO\_WAIT, so an oversized message is rejected with \-ENOMEM and its containers are released\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/zephyrproject-rtos/zephyr/security/advisories/GHSA-jq99-9864-8c8v>)
- [NVD CVE\-2026\-112929](<https://nvd.nist.gov/vuln/detail/CVE-2026-112929>)
- [修正 \(github\.com\)](<https://github.com/zephyrproject-rtos/zephyr/commit/34a773a6049a01e273514f3f675cf1283be4d66d>)
