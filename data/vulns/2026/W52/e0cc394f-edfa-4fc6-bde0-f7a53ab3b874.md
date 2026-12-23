---
{
  "uuid": "e0cc394f-edfa-4fc6-bde0-f7a53ab3b874",
  "ids": [
    "CVE-2026-125428"
  ],
  "title": "Improper Input Validation vulnerability in Apache NimBLE LE Audio broadcast sink and Broadcast Audio Scan Service (BASS).",
  "summary": "Improper Input Validation vulnerability in Apache NimBLE LE Audio broadcast sink and Broadcast Audio Scan Service (BASS).\n\nThe broadcast sink used the number of subgroups received in the Broadcast Audio Source Endpoint (BASE) without checking it against the size of the subgroups array. BASS looked up the handler for an opcode written to the Control Point characteristic using the size of the handler table in bytes instead of the number of entries, and stored the full length of Add Source and Modify Source metadata that was truncated to the metadata buffer. A nearby unauthenticated device broadcasting a specially crafted BASE could make a synchronizing sink write past the subgroups array, and a connected peer could make the host read beyond the BASS handler table and call a function pointer from out-of-bounds memory, or make the Receive State characteristic disclose memory beyond the metadata buffer, leading to memory corruption, information disclosure or denial of service. This issue requires the LE Audio broadcast sink (BLE_AUDIO_BROADCAST_SINK) or BASS (BLE_SVC_AUDIO_BASS, with a paired peer, which is possible with Just Works pairing) to be enabled.\n\nThis issue affects Apache NimBLE: through 1.10.0.\n\nUsers are recommended to upgrade to version 1.11.0, which fixes the issue.",
  "titleJa": "Apache NimBLE LE Audio ブロードキャスト シンクおよびBroadcast Audio スキャン サービス (BASS) の不適切な入力検証脆弱性。",
  "summaryJa": "Apache NimBLE LE Audio ブロードキャスト シンクおよび Broadcast Audio スキャン サービス (BASS) の不適切な入力検証脆弱性。。。BASS (Broadcast Audio Scan Service) 。 音声...................... 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。ブロードキャストシンクは、Broadcast Audio Source Endpoint (BASE)で受信したサブグループ数を使用し、サブグループ img の大きさを検査しなかった。。.... ブロードキャストシンクは、サブグループのサイズを. にチェックせずに、Broadcast Audio Source Endpoint (BASE) で受信したサブグループ数を使用した。。。。。.................... は、ブロードキャストは、Broadcastcast は、Broadcastcast は、Bout は、Broadcast は、Bout は、Bout は、Bout は、Broadcast は、Bout は、サブグループを は、サブグループ数を割り当てた。。は、Broad * * * * * * * * は、サブグループ数 * は、サブグループ数 * * * は、サブグループ数 * は、サブグループ数 * は、サブグループ数 * * は、標準です。は、サブグループは、それぞれ、サブグループは、Bは、標準です。。。。は、B * * * * は、B は、Bは、B は、B は、Broad は、B * は、B は、B は、B は、B は、B は、B は、B は、B は、B が、B が、B は、B は、B は、B は、B は、B は、B は、B は、B は、B は、B は、B は、B は、A は、B は、です。は、B は、B は、B は、です。です。は。はははははは、B はです。は、と、です。。。。は、BASSは、エントリ数の代わりに、ハンドルテーブルのサイズをバイト単位で使用してコントロールポイント特性に書かれたオペコードに対してハンドラを調べ、メタデータバッファに切り捨てられたAddSourceおよびModifySourceメタデータの全長を格納した。のコードが、.NET の.NET コードで定義されている。.NET の.NET コード..ファイルは、.NET の.NET ファイル.クラスに格納される。。..。..。. :.................................................................................................................... ファイル ファイル :......................................................... ファイル............ ファイル ファイル :... ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル : : : ファイル ファイル ファイル : : ファイル ファイル : ファイル : : : ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル : ファイル : : ファイル ファイル ファイル ファイル : : : : : ファイル ファイル ファイル ファイル は、  ファイル は は、 ファイル は、 は、",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-125428",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-125428"
    },
    {
      "kind": "patch",
      "url": "https://github.com/apache/mynewt-nimble/commit/93a6bcbbdd27a5fe74d7a6405eb1ea804a6ab528",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/apache/mynewt-nimble/commit/94b12fa4b93af0d583f78ae993f2b299c3ae0945",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/apache/mynewt-nimble/commit/af136a9db21a45be7e453a0841314d431c0fcc28",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://lists.apache.org/thread/cppbhqk6mn383r9l657lwo5s3qnsbrop",
      "host": "lists.apache.org",
      "label": "lists.apache.org"
    }
  ],
  "publishedAt": "2026-12-22T12:19:20.250Z",
  "updatedAt": "2026-12-22T19:18:16.420Z",
  "firstSeenAt": "2026-12-23T03:03:44.494Z",
  "week": "2026-W52"
}
---

# Apache NimBLE LE Audio ブロードキャスト シンクおよびBroadcast Audio スキャン サービス \(BASS\) の不適切な入力検証脆弱性。

- **ID**: CVE\-2026\-125428
- **危険度**: Critical（緊急） (CVSS 9.1)
- **公開**: 2026-12-22

## 概要（機械翻訳）

Apache NimBLE LE Audio ブロードキャスト シンクおよび Broadcast Audio スキャン サービス \(BASS\) の不適切な入力検証脆弱性。。。BASS \(Broadcast Audio Scan Service\) 。 音声\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。ブロードキャストシンクは、Broadcast Audio Source Endpoint \(BASE\)で受信したサブグループ数を使用し、サブグループ img の大きさを検査しなかった。。\.\.\.\. ブロードキャストシンクは、サブグループのサイズを\. にチェックせずに、Broadcast Audio Source Endpoint \(BASE\) で受信したサブグループ数を使用した。。。。。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. は、ブロードキャストは、Broadcastcast は、Broadcastcast は、Bout は、Broadcast は、Bout は、Bout は、Bout は、Broadcast は、Bout は、サブグループを は、サブグループ数を割り当てた。。は、Broad \* \* \* \* \* \* \* \* は、サブグループ数 \* は、サブグループ数 \* \* \* は、サブグループ数 \* は、サブグループ数 \* は、サブグループ数 \* \* は、標準です。は、サブグループは、それぞれ、サブグループは、Bは、標準です。。。。は、B \* \* \* \* は、B は、Bは、B は、B は、Broad は、B \* は、B は、B は、B は、B は、B は、B は、B は、B は、B が、B が、B は、B は、B は、B は、B は、B は、B は、B は、B は、B は、B は、B は、B は、A は、B は、です。は、B は、B は、B は、です。です。は。はははははは、B はです。は、と、です。。。。は、BASSは、エントリ数の代わりに、ハンドルテーブルのサイズをバイト単位で使用してコントロールポイント特性に書かれたオペコードに対してハンドラを調べ、メタデータバッファに切り捨てられたAddSourceおよびModifySourceメタデータの全長を格納した。のコードが、\.NET の\.NET コードで定義されている。\.NET の\.NET コード\.\.ファイルは、\.NET の\.NET ファイル\.クラスに格納される。。\.\.。\.\.。\. \:\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. ファイル ファイル \:\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. ファイル\.\.\.\.\.\.\.\.\.\.\.\. ファイル ファイル \:\.\.\. ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル \: \: \: ファイル ファイル ファイル \: \: ファイル ファイル \: ファイル \: \: \: ファイル ファイル ファイル ファイル ファイル ファイル ファイル ファイル \: ファイル \: \: ファイル ファイル ファイル ファイル \: \: \: \: \: ファイル ファイル ファイル ファイル は、  ファイル は は、 ファイル は、 は、

## 原文

Improper Input Validation vulnerability in Apache NimBLE LE Audio broadcast sink and Broadcast Audio Scan Service \(BASS\)\.
  
The broadcast sink used the number of subgroups received in the Broadcast Audio Source Endpoint \(BASE\) without checking it against the size of the subgroups array\. BASS looked up the handler for an opcode written to the Control Point characteristic using the size of the handler table in bytes instead of the number of entries, and stored the full length of Add Source and Modify Source metadata that was truncated to the metadata buffer\. A nearby unauthenticated device broadcasting a specially crafted BASE could make a synchronizing sink write past the subgroups array, and a connected peer could make the host read beyond the BASS handler table and call a function pointer from out\-of\-bounds memory, or make the Receive State characteristic disclose memory beyond the metadata buffer, leading to memory corruption, information disclosure or denial of service\. This issue requires the LE Audio broadcast sink \(BLE\_AUDIO\_BROADCAST\_SINK\) or BASS \(BLE\_SVC\_AUDIO\_BASS, with a paired peer, which is possible with Just Works pairing\) to be enabled\.
  
This issue affects Apache NimBLE\: through 1\.10\.0\.
  
Users are recommended to upgrade to version 1\.11\.0, which fixes the issue\.

## リンク

- [NVD CVE\-2026\-125428](<https://nvd.nist.gov/vuln/detail/CVE-2026-125428>)
- [修正 \(github\.com\)](<https://github.com/apache/mynewt-nimble/commit/93a6bcbbdd27a5fe74d7a6405eb1ea804a6ab528>)
- [修正 \(github\.com\)](<https://github.com/apache/mynewt-nimble/commit/94b12fa4b93af0d583f78ae993f2b299c3ae0945>)
- [修正 \(github\.com\)](<https://github.com/apache/mynewt-nimble/commit/af136a9db21a45be7e453a0841314d431c0fcc28>)
- [lists\.apache\.org](<https://lists.apache.org/thread/cppbhqk6mn383r9l657lwo5s3qnsbrop>)
