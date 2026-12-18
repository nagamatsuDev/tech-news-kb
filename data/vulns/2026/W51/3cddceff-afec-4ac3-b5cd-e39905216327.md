---
{
  "uuid": "3cddceff-afec-4ac3-b5cd-e39905216327",
  "ids": [
    "CVE-2026-149611"
  ],
  "title": "XmlEncoder::decode() refuses documents that have a document type, but it checked them after loading the document.",
  "summary": "XmlEncoder::decode() refuses documents that have a document type, but it checked them after loading the document. libxml processes the internal subset of the document type first. With libxml before 2.11, a body of 16 KB grows the process by about 410 MB outside memory_limit, before the error. With libxml before 2.12, a body of 54 KB takes about 6 seconds of CPU. Debian 12 and 13, Ubuntu 24.04 and the official PHP images still ship such versions of libxml.\n\nApplications that decode XML sent by a client are affected, like with #[MapRequestPayload], which accepts XML unless its acceptFormat option says otherwise.\n\nXmlEncoder::decode() now refuses documents that may have a document type, before loading them. Documents in UTF-16 or UCS-4, and in encodings like Shift_JIS or UTF-7, are refused when they contain <!DOCTYPE, even as text. In other documents, <!DOCTYPE as text is refused when more than 50,000 bytes of comments, processing instructions and white space come before the root element. This limit is 16,666 bytes when the XML declaration names another encoding than UTF-8 or ASCII. An XML declaration that isn't well-formed is refused too.\n\nUTF-16 and UCS-4 documents that declare UCS-4, UTF-32 or UCS-2 are refused. EBCDIC documents are refused, and so are documents in another encoding that iconv can't convert. Without the iconv extension, all the documents in another encoding are refused. So are the encoding names that only libxml knows, like ISO-LATIN-1. Where libxml converts with ICU, like on Ubuntu and on Debian up to 12, libxml knows about 500 more encoding labels than iconv, like ks_c_5601-1987. Documents with these labels are refused too. All these refusals give the error \"Document types are not allowed.\", even when the document has no document type. An application can convert such a document to UTF-8 and remove its XML declaration before decoding it.\n\nXML_DOCUMENT_TYPE_NODE in the decoder_ignored_node_types context option still skips the check.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 8.2,
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [
    "Linux"
  ],
  "languages": [
    "PHP"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/symfony/symfony/security/advisories/GHSA-jc94-c3hf-g97m",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149611",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-149611"
    },
    {
      "kind": "patch",
      "url": "https://github.com/symfony/symfony/commit/b09fe24f1ba7bc4f2e9ac26700a50886198d9aaa",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://symfony.com/cve-2026-149611",
      "host": "symfony.com",
      "label": "symfony.com"
    }
  ],
  "publishedAt": "2026-12-16T09:17:48.237Z",
  "updatedAt": "2026-12-17T16:35:38.910Z",
  "firstSeenAt": "2026-12-16T10:03:51.754Z",
  "week": "2026-W51"
}
---

# XmlEncoder\:\:decode\(\) refuses documents that have a document type, but it checked them after loading the document\.

- **ID**: CVE\-2026\-149611
- **危険度**: High（重要） (CVSS 8.2)
- **OS**: Linux
- **言語**: PHP
- **公開**: 2026-12-16

## 原文

XmlEncoder\:\:decode\(\) refuses documents that have a document type, but it checked them after loading the document\. libxml processes the internal subset of the document type first\. With libxml before 2\.11, a body of 16 KB grows the process by about 410 MB outside memory\_limit, before the error\. With libxml before 2\.12, a body of 54 KB takes about 6 seconds of CPU\. Debian 12 and 13, Ubuntu 24\.04 and the official PHP images still ship such versions of libxml\.
  
Applications that decode XML sent by a client are affected, like with \#\[MapRequestPayload\], which accepts XML unless its acceptFormat option says otherwise\.
  
XmlEncoder\:\:decode\(\) now refuses documents that may have a document type, before loading them\. Documents in UTF\-16 or UCS\-4, and in encodings like Shift\_JIS or UTF\-7, are refused when they contain &lt;\!DOCTYPE, even as text\. In other documents, &lt;\!DOCTYPE as text is refused when more than 50,000 bytes of comments, processing instructions and white space come before the root element\. This limit is 16,666 bytes when the XML declaration names another encoding than UTF\-8 or ASCII\. An XML declaration that isn't well\-formed is refused too\.
  
UTF\-16 and UCS\-4 documents that declare UCS\-4, UTF\-32 or UCS\-2 are refused\. EBCDIC documents are refused, and so are documents in another encoding that iconv can't convert\. Without the iconv extension, all the documents in another encoding are refused\. So are the encoding names that only libxml knows, like ISO\-LATIN\-1\. Where libxml converts with ICU, like on Ubuntu and on Debian up to 12, libxml knows about 500 more encoding labels than iconv, like ks\_c\_5601\-1987\. Documents with these labels are refused too\. All these refusals give the error "Document types are not allowed\.", even when the document has no document type\. An application can convert such a document to UTF\-8 and remove its XML declaration before decoding it\.
  
XML\_DOCUMENT\_TYPE\_NODE in the decoder\_ignored\_node\_types context option still skips the check\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/symfony/symfony/security/advisories/GHSA-jc94-c3hf-g97m>)
- [NVD CVE\-2026\-149611](<https://nvd.nist.gov/vuln/detail/CVE-2026-149611>)
- [修正 \(github\.com\)](<https://github.com/symfony/symfony/commit/b09fe24f1ba7bc4f2e9ac26700a50886198d9aaa>)
- [symfony\.com](<https://symfony.com/cve-2026-149611>)
