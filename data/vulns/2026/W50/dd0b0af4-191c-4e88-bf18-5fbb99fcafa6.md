---
{
  "uuid": "dd0b0af4-191c-4e88-bf18-5fbb99fcafa6",
  "ids": [
    "CVE-2026-86048"
  ],
  "title": "Dango is a decentralized perpetual futures exchange.",
  "summary": "Dango is a decentralized perpetual futures exchange. From 0.20.0 until 0.28.0, process_index_price_for_pair selected the EWMA branch during non-Regular or stale sessions, and compute_impact_price used permissionless resting order-book liquidity. During recurring commodity-market closures, an unauthenticated participant could open positions against the market-making vault, repeatedly place recoverable resting orders within a price band that was itself centered on the manipulated index_price, and compound the index away from the last oracle price. compute_user_equity and compute_available_margin marked positions using index_price. Because the same index determined available margin, the participant could withdraw fabricated profit as real settlement USDC before the market reopened. Subsequent oracle normalization and liquidation could not recover the withdrawn funds and instead allocated the deficit to vault liquidity providers, existing counterparties through automatic deleveraging, and insurance. Exploitation requires sufficient closed-session duration, order-book conditions, and counterparty capacity, but requires no privileged key or oracle compromise. This issue is fixed in version 0.28.0.",
  "titleJa": "ダンゴは分散型の永久先物取引所です。",
  "summaryJa": "団子(だんご)は、分散型の永久先物取引所。。                                                                                                                                                                                                                                          0.20.0から0.28.0まで、process_index_price_for_pairは非正規または高次のセッション中にEWMAブランチを選択し、compute_impact_priceはパーミッションレスの休止順序帳流動性を用いた。。 。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.5,
  "cvssVector": "CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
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
      "url": "https://github.com/left-curve/left-curve/security/advisories/GHSA-mrmp-9x6x-r6p8",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-86048",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-86048"
    },
    {
      "kind": "patch",
      "url": "https://github.com/left-curve/left-curve/commit/c0be70722b1b136151e69143e8cc4b3840a63a1a",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/left-curve/left-curve/pull/2241",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/left-curve/left-curve/releases/tag/v0.28.0CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-10T19:22:02.763Z",
  "updatedAt": "2026-12-18T21:29:04.783Z",
  "firstSeenAt": "2026-12-19T01:52:55.936Z",
  "week": "2026-W50"
}
---

# ダンゴは分散型の永久先物取引所です。

- **ID**: CVE\-2026\-86048
- **危険度**: Critical（緊急） (CVSS 9.5)
- **公開**: 2026-12-10

## 概要（機械翻訳）

団子\(だんご\)は、分散型の永久先物取引所。。                                                                                                                                                                                                                                          0\.20\.0から0\.28\.0まで、process\_index\_price\_for\_pairは非正規または高次のセッション中にEWMAブランチを選択し、compute\_impact\_priceはパーミッションレスの休止順序帳流動性を用いた。。 。

## 原文

Dango is a decentralized perpetual futures exchange\. From 0\.20\.0 until 0\.28\.0, process\_index\_price\_for\_pair selected the EWMA branch during non\-Regular or stale sessions, and compute\_impact\_price used permissionless resting order\-book liquidity\. During recurring commodity\-market closures, an unauthenticated participant could open positions against the market\-making vault, repeatedly place recoverable resting orders within a price band that was itself centered on the manipulated index\_price, and compound the index away from the last oracle price\. compute\_user\_equity and compute\_available\_margin marked positions using index\_price\. Because the same index determined available margin, the participant could withdraw fabricated profit as real settlement USDC before the market reopened\. Subsequent oracle normalization and liquidation could not recover the withdrawn funds and instead allocated the deficit to vault liquidity providers, existing counterparties through automatic deleveraging, and insurance\. Exploitation requires sufficient closed\-session duration, order\-book conditions, and counterparty capacity, but requires no privileged key or oracle compromise\. This issue is fixed in version 0\.28\.0\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/left-curve/left-curve/security/advisories/GHSA-mrmp-9x6x-r6p8>)
- [NVD CVE\-2026\-86048](<https://nvd.nist.gov/vuln/detail/CVE-2026-86048>)
- [修正 \(github\.com\)](<https://github.com/left-curve/left-curve/commit/c0be70722b1b136151e69143e8cc4b3840a63a1a>)
- [修正 \(github\.com\)](<https://github.com/left-curve/left-curve/pull/2241>)
- [github\.com](<https://github.com/left-curve/left-curve/releases/tag/v0.28.0CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H>)
