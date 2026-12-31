---
{
  "uuid": "3baa42bd-d46e-4a8b-b9c0-6a9b92eee5f0",
  "ids": [
    "CVE-2026-160322"
  ],
  "title": "Mojo::IOLoop::Server versions before 9.56 for Perl keep connections with an unfinished TLS handshake open without a timeout.",
  "summary": "Mojo::IOLoop::Server versions before 9.56 for Perl keep connections with an unfinished TLS handshake open without a timeout.\n\nMojo::IOLoop::Server is the non-blocking TCP server used by the Mojolicious HTTP servers.\n\nNo timer is started when a connection to a TLS listener is accepted. The inactivity timeout only applies once the handshake has finished, so a connection that sends nothing, or stops partway through the handshake, stays open until the client closes it.\n\nA remote client can use up the file descriptors of a server by opening idle connections.",
  "titleJa": "Mojo::IOLoop::Server は Perl 用の Hg&56 以前のバージョンで、タイムアウトせずに未完成の TLS ハンドシェイクとの接続を継続します。",
  "summaryJa": "Mojo::IOLoop::Server は Perl 用の Hg&56 以前のバージョンで、タイムアウトせずに未完成の TLS ハンドシェイクとの接続を継続します。: IOLoop::Server は Jr&56 より前のバージョンです。。................. は、未完成の TLS ハンドシェイクはタイムアウトなしでオープンである。。。。。。。。。。Mojo::IOLoop::Serverは、Mojolicious HTTPサーバーで使用される非ブロックTCPサーバーです。。::IOLoop::Serverは、Mojolicious HTTPサーバーで使用される非ブロックTCPサーバーです。: : : : : : : : : : : : : : : : : : : : : : : : : : : : :. : : : : : : : : : : : : : は、ブロックTCPサーバーは、HTTPサーバー。は、HTTPサーバー。TLSリスナーへの接続が受け入れられると、タイマーは起動しません。。は TLS リスナーに接続される。は TLS リスナーが受信される。 は TLS が受信される。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160322",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160322"
    },
    {
      "kind": "patch",
      "url": "https://github.com/mojolicious/mojo/commit/2bf8a6436df947ffdde83501c1442ab6d834dfb2.patch",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://metacpan.org/release/SRI/Mojolicious-9.56/changes",
      "host": "metacpan.org",
      "label": "metacpan.org"
    }
  ],
  "publishedAt": "2026-12-30T01:18:09.317Z",
  "updatedAt": "2026-12-30T19:18:17.583Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# Mojo\:\:IOLoop\:\:Server は Perl 用の Hg&amp;56 以前のバージョンで、タイムアウトせずに未完成の TLS ハンドシェイクとの接続を継続します。

- **ID**: CVE\-2026\-160322
- **危険度**: Critical（緊急） (CVSS 9.8)
- **公開**: 2026-12-30

## 概要（機械翻訳）

Mojo\:\:IOLoop\:\:Server は Perl 用の Hg&amp;56 以前のバージョンで、タイムアウトせずに未完成の TLS ハンドシェイクとの接続を継続します。\: IOLoop\:\:Server は Jr&amp;56 より前のバージョンです。。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. は、未完成の TLS ハンドシェイクはタイムアウトなしでオープンである。。。。。。。。。。Mojo\:\:IOLoop\:\:Serverは、Mojolicious HTTPサーバーで使用される非ブロックTCPサーバーです。。\:\:IOLoop\:\:Serverは、Mojolicious HTTPサーバーで使用される非ブロックTCPサーバーです。\: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \: \:\. \: \: \: \: \: \: \: \: \: \: \: \: \: は、ブロックTCPサーバーは、HTTPサーバー。は、HTTPサーバー。TLSリスナーへの接続が受け入れられると、タイマーは起動しません。。は TLS リスナーに接続される。は TLS リスナーが受信される。 は TLS が受信される。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。

## 原文

Mojo\:\:IOLoop\:\:Server versions before 9\.56 for Perl keep connections with an unfinished TLS handshake open without a timeout\.
  
Mojo\:\:IOLoop\:\:Server is the non\-blocking TCP server used by the Mojolicious HTTP servers\.
  
No timer is started when a connection to a TLS listener is accepted\. The inactivity timeout only applies once the handshake has finished, so a connection that sends nothing, or stops partway through the handshake, stays open until the client closes it\.
  
A remote client can use up the file descriptors of a server by opening idle connections\.

## リンク

- [NVD CVE\-2026\-160322](<https://nvd.nist.gov/vuln/detail/CVE-2026-160322>)
- [修正 \(github\.com\)](<https://github.com/mojolicious/mojo/commit/2bf8a6436df947ffdde83501c1442ab6d834dfb2.patch>)
- [metacpan\.org](<https://metacpan.org/release/SRI/Mojolicious-9.56/changes>)
