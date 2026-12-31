---
{
  "uuid": "67ceddfe-28a6-43c6-9c66-eee39af9ddb8",
  "ids": [
    "CVE-2026-160256"
  ],
  "title": "Mojo::URL versions before 9.56 for Perl render a path that starts with two slashes as a link to another host.",
  "summary": "Mojo::URL versions before 9.56 for Perl render a path that starts with two slashes as a link to another host.\n\nMojo::URL parses and generates URLs.\n\nA URL without a host is written out with its path unchanged, so the path //example.com/x becomes a reference to the host example.com. In an application with a wildcard route at the root, url_for, url_with and redirect_to for the current route produce such a URL from the request path.\n\nAn attacker can craft a link to the application whose response redirects to, or contains links and form actions for, a host the attacker chose.",
  "titleJa": "Mojo::URL は Perl 用の Hg.56 より前のバージョンで、2 つのスラッシュを別のホストへのリンクとして開始するパスをレンダリングします。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.1,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-160256",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-160256"
    },
    {
      "kind": "patch",
      "url": "https://github.com/mojolicious/mojo/commit/28711bc6f697c02254f9ae1aa2e4188085a57214.patch",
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
  "publishedAt": "2026-12-30T01:18:05.903Z",
  "updatedAt": "2026-12-30T20:19:50.683Z",
  "firstSeenAt": "2026-12-31T03:24:22.335Z",
  "week": "2026-W53"
}
---

# Mojo\:\:URL は Perl 用の Hg\.56 より前のバージョンで、2 つのスラッシュを別のホストへのリンクとして開始するパスをレンダリングします。

- **ID**: CVE\-2026\-160256
- **危険度**: Critical（緊急） (CVSS 9.1)
- **公開**: 2026-12-30

## 原文

Mojo\:\:URL versions before 9\.56 for Perl render a path that starts with two slashes as a link to another host\.
  
Mojo\:\:URL parses and generates URLs\.
  
A URL without a host is written out with its path unchanged, so the path //example\.com/x becomes a reference to the host example\.com\. In an application with a wildcard route at the root, url\_for, url\_with and redirect\_to for the current route produce such a URL from the request path\.
  
An attacker can craft a link to the application whose response redirects to, or contains links and form actions for, a host the attacker chose\.

## リンク

- [NVD CVE\-2026\-160256](<https://nvd.nist.gov/vuln/detail/CVE-2026-160256>)
- [修正 \(github\.com\)](<https://github.com/mojolicious/mojo/commit/28711bc6f697c02254f9ae1aa2e4188085a57214.patch>)
- [metacpan\.org](<https://metacpan.org/release/SRI/Mojolicious-9.56/changes>)
