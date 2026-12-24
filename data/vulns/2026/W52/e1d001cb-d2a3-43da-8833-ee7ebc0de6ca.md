---
{
  "uuid": "e1d001cb-d2a3-43da-8833-ee7ebc0de6ca",
  "ids": [
    "CVE-2026-149785"
  ],
  "title": "Mail::Make versions before 0.24.0 for Perl send mail to addresses hidden in a display name in smtpsend.",
  "summary": "Mail::Make versions before 0.24.0 for Perl send mail to addresses hidden in a display name in smtpsend.\n\nMail::Make is a strict, fluent MIME email builder.\n\nsmtpsend takes the envelope recipients from every <...> in the To, Cc and Bcc headers, and the envelope sender from the first <...> in From, without parsing the addresses. A header such as \"Alice <attacker@example.com>\" <alice@example.org> names one mailbox, but smtpsend sends the message to both addresses.\n\nAn attacker who chooses the display name of an address, such as in a sign-up or contact form, can receive copies of mail sent to someone else and set the envelope sender that receives bounces. Mail clients show only the intended recipient.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149785",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149785"
    },
    {
      "kind": "reference",
      "url": "https://metacpan.org/release/JDEGUEST/Mail-Make-v0.24.0/changes",
      "host": "metacpan.org",
      "label": "metacpan.org"
    }
  ],
  "publishedAt": "2026-12-23T01:18:06.097Z",
  "updatedAt": "2026-12-23T18:19:17.320Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# Mail\:\:Make versions before 0\.24\.0 for Perl send mail to addresses hidden in a display name in smtpsend\.

- **ID**: CVE\-2026\-149785
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-23

## 原文

Mail\:\:Make versions before 0\.24\.0 for Perl send mail to addresses hidden in a display name in smtpsend\.
  
Mail\:\:Make is a strict, fluent MIME email builder\.
  
smtpsend takes the envelope recipients from every &lt;\.\.\.&gt; in the To, Cc and Bcc headers, and the envelope sender from the first &lt;\.\.\.&gt; in From, without parsing the addresses\. A header such as "Alice &lt;attacker@example\.com&gt;" &lt;alice@example\.org&gt; names one mailbox, but smtpsend sends the message to both addresses\.
  
An attacker who chooses the display name of an address, such as in a sign\-up or contact form, can receive copies of mail sent to someone else and set the envelope sender that receives bounces\. Mail clients show only the intended recipient\.

## リンク

- [NVD CVE\-2026\-149785](<https://nvd.nist.gov/vuln/detail/CVE-2026-149785>)
- [metacpan\.org](<https://metacpan.org/release/JDEGUEST/Mail-Make-v0.24.0/changes>)
