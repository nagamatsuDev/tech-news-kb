---
{
  "uuid": "e72da324-fbe0-429e-a5eb-3dfc3f4bad01",
  "ids": [
    "CVE-2026-147502"
  ],
  "title": "NFS-Ganesha V4.0 through V15.14 contains a heap buffer overflow vulnerability in xdr_setaclargs that allows unauthenticated remote client...",
  "summary": "NFS-Ganesha V4.0 through V15.14 contains a heap buffer overflow vulnerability in xdr_setaclargs that allows unauthenticated remote clients to corrupt heap memory via mismatched ACL entry counts. Attackers can send a single AUTH_NONE NFSACL v3 SETACL request with acl_access_count zero and 4096 entries to crash ganesha.nfsd or potentially execute code.",
  "titleJa": "NFS-Ganesha V4.0からV15.14までは、認証されていないリモートクライアントを許可するxdr_setaclargsでヒープバッファオーバーフロー脆弱性が含まれています。",
  "summaryJa": "NFS-Ganesha V4.0からV15.14までは、xdr_setaclargsのヒープバッファオーバーフロー脆弱性を含み、不整合なACLエントリカウントによるヒープメモリの破損を可能にする。クライアントは、未認証のリモートクライアントがヒープメモリを破損させる。攻撃者は、acl_access_count 0および4096エントリを持つ単一のAUTH_NONE NFSACL v3 SETACLリクエストを送信して、banesha.nfsdまたは潜在的に実行コードにクラッシュさせることができる。は、.ntx コードが実行可能である。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147502",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-147502"
    },
    {
      "kind": "reference",
      "url": "https://github.com/nfs-ganesha/nfs-ganesha/blob/V15.14/src/MainNFSD/nfs_worker_thread.c#L1883-L1892",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/nfs-ganesha/nfs-ganesha/blob/V15.14/src/Protocols/XDR/xdr_nfsacl.c#L120-L161",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://review.gerrithub.io/c/ffilz/nfs-ganesha/+/1264793",
      "host": "review.gerrithub.io",
      "label": "review.gerrithub.io"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/nfs-ganesha-v4-0-through-v15-14-heap-buffer-overflow-via-nfsacl-setacl-xdr-setaclargs",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-08T17:17:36.600Z",
  "updatedAt": "2026-12-08T18:24:17.360Z",
  "firstSeenAt": "2026-12-09T07:27:42.795Z",
  "week": "2026-W50"
}
---

# NFS\-Ganesha V4\.0からV15\.14までは、認証されていないリモートクライアントを許可するxdr\_setaclargsでヒープバッファオーバーフロー脆弱性が含まれています。

- **ID**: CVE\-2026\-147502
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-08

## 概要（機械翻訳）

NFS\-Ganesha V4\.0からV15\.14までは、xdr\_setaclargsのヒープバッファオーバーフロー脆弱性を含み、不整合なACLエントリカウントによるヒープメモリの破損を可能にする。クライアントは、未認証のリモートクライアントがヒープメモリを破損させる。攻撃者は、acl\_access\_count 0および4096エントリを持つ単一のAUTH\_NONE NFSACL v3 SETACLリクエストを送信して、banesha\.nfsdまたは潜在的に実行コードにクラッシュさせることができる。は、\.ntx コードが実行可能である。

## 原文

NFS\-Ganesha V4\.0 through V15\.14 contains a heap buffer overflow vulnerability in xdr\_setaclargs that allows unauthenticated remote clients to corrupt heap memory via mismatched ACL entry counts\. Attackers can send a single AUTH\_NONE NFSACL v3 SETACL request with acl\_access\_count zero and 4096 entries to crash ganesha\.nfsd or potentially execute code\.

## リンク

- [NVD CVE\-2026\-147502](<https://nvd.nist.gov/vuln/detail/CVE-2026-147502>)
- [github\.com](<https://github.com/nfs-ganesha/nfs-ganesha/blob/V15.14/src/MainNFSD/nfs_worker_thread.c#L1883-L1892>)
- [github\.com](<https://github.com/nfs-ganesha/nfs-ganesha/blob/V15.14/src/Protocols/XDR/xdr_nfsacl.c#L120-L161>)
- [review\.gerrithub\.io](<https://review.gerrithub.io/c/ffilz/nfs-ganesha/+/1264793>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/nfs-ganesha-v4-0-through-v15-14-heap-buffer-overflow-via-nfsacl-setacl-xdr-setaclargs>)
