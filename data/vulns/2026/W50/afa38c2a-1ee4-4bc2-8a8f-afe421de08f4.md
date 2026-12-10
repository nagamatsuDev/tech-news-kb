---
{
  "uuid": "afa38c2a-1ee4-4bc2-8a8f-afe421de08f4",
  "ids": [
    "CVE-2026-147430"
  ],
  "title": "Netty's HTTP/3-to-HTTP/1 conversion in `netty-codec-http3` maps the HTTP/3 `:authority` pseudo-header directly to an HTTP/1 `Host` header...",
  "summary": "Netty's HTTP/3-to-HTTP/1 conversion in `netty-codec-http3` maps the HTTP/3 `:authority` pseudo-header directly to an HTTP/1 `Host` header without validating it. For `http` and `https` requests, RFC 9114 forbids userinfo in `:authority`, and RFC 9110 recommends treating userinfo from untrusted sources as an error. Netty does not reject such requests. `Http3HeadersSink` accepts them, and `Http3ToHttpHeaderTranslator` forwards a value such as `trusted.example@attacker.example` unchanged into the `Host` header. The reverse direction, `HttpConversionUtil.setHttp3Authority(...)`, already strips userinfo.  A remote, unauthenticated HTTP/3 client can exploit this by sending a request whose `:authority` contains userinfo. After the downgrade, a downstream component that parses the `Host` value as a URI authority may treat the part before `@` as userinfo and the part after it as the real host. That component can then make a different authority decision than the one that saw the raw string. The result is authority/Host confusion, which can affect routing, allow-list checks, URL generation, password-reset or verification links, cache keys, and backend selection. The demonstrated impact is loss of integrity. No code execution, memory corruption, or availability impact is claimed.  Affected users are those of `io.netty:netty-codec-http3` versions 4.2.2.Final through 4.2.21.Final who convert inbound HTTP/3 requests to HTTP/1, for example with `Http3FrameToHttpObjectCodec` on the server side or by calling `HttpConversionUtil.toHttpRequest(...)` directly. Gateway, proxy, and protocol-bridging deployments that pass the downgraded `Host` value to other components are the most exposed. The issue is fixed in 4.2.22.Final.  ---",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N",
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
      "url": "https://access.redhat.com/security/cve/CVE-2026-147430",
      "host": "access.redhat.com",
      "label": "ベンダー発表 (access.redhat.com)"
    },
    {
      "kind": "vendor",
      "url": "https://github.com/netty/netty/security/advisories/GHSA-w2m9-rvg6-gfxg",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147430",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-147430"
    },
    {
      "kind": "reference",
      "url": "https://bugzilla.redhat.com/show_bug.cgi?id=2593171",
      "host": "bugzilla.redhat.com",
      "label": "bugzilla.redhat.com"
    }
  ],
  "publishedAt": "2026-12-09T09:18:17.563Z",
  "updatedAt": "2026-12-09T09:18:17.733Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# Netty's HTTP/3\-to\-HTTP/1 conversion in \`netty\-codec\-http3\` maps the HTTP/3 \`\:authority\` pseudo\-header directly to an HTTP/1 \`Host\` header\.\.\.

- **ID**: CVE\-2026\-147430
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-09

## 原文

Netty's HTTP/3\-to\-HTTP/1 conversion in \`netty\-codec\-http3\` maps the HTTP/3 \`\:authority\` pseudo\-header directly to an HTTP/1 \`Host\` header without validating it\. For \`http\` and \`https\` requests, RFC 9114 forbids userinfo in \`\:authority\`, and RFC 9110 recommends treating userinfo from untrusted sources as an error\. Netty does not reject such requests\. \`Http3HeadersSink\` accepts them, and \`Http3ToHttpHeaderTranslator\` forwards a value such as \`trusted\.example@attacker\.example\` unchanged into the \`Host\` header\. The reverse direction, \`HttpConversionUtil\.setHttp3Authority\(\.\.\.\)\`, already strips userinfo\.  A remote, unauthenticated HTTP/3 client can exploit this by sending a request whose \`\:authority\` contains userinfo\. After the downgrade, a downstream component that parses the \`Host\` value as a URI authority may treat the part before \`@\` as userinfo and the part after it as the real host\. That component can then make a different authority decision than the one that saw the raw string\. The result is authority/Host confusion, which can affect routing, allow\-list checks, URL generation, password\-reset or verification links, cache keys, and backend selection\. The demonstrated impact is loss of integrity\. No code execution, memory corruption, or availability impact is claimed\.  Affected users are those of \`io\.netty\:netty\-codec\-http3\` versions 4\.2\.2\.Final through 4\.2\.21\.Final who convert inbound HTTP/3 requests to HTTP/1, for example with \`Http3FrameToHttpObjectCodec\` on the server side or by calling \`HttpConversionUtil\.toHttpRequest\(\.\.\.\)\` directly\. Gateway, proxy, and protocol\-bridging deployments that pass the downgraded \`Host\` value to other components are the most exposed\. The issue is fixed in 4\.2\.22\.Final\.  \-\-\-

## リンク

- [ベンダー発表 \(access\.redhat\.com\)](<https://access.redhat.com/security/cve/CVE-2026-147430>)
- [ベンダー発表 \(github\.com\)](<https://github.com/netty/netty/security/advisories/GHSA-w2m9-rvg6-gfxg>)
- [NVD CVE\-2026\-147430](<https://nvd.nist.gov/vuln/detail/CVE-2026-147430>)
- [bugzilla\.redhat\.com](<https://bugzilla.redhat.com/show_bug.cgi?id=2593171>)
