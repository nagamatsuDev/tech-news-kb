---
{
  "uuid": "90fbfaff-eab7-4434-b2d6-78173fdc7aac",
  "ids": [
    "CVE-2026-142065"
  ],
  "title": "FOG Project before 1.5.10.2149 and 1.6.0-alpha.980 before 1.6.0-beta.2765 contains an OS command injection vulnerability in MulticastTask...",
  "summary": "FOG Project before 1.5.10.2149 and 1.6.0-alpha.980 before 1.6.0-beta.2765 contains an OS command injection vulnerability in MulticastTask::getCMD() in multicasttask.class.php, which interpolates the image path, image filenames, and multicast settings unescaped into the udp-sender command line that the root FOGMulticastManager service runs through proc_open(). Attackers on the imaging network can plant a filename containing shell metacharacters in an image directory through the world-writable NFS export, and authenticated users can supply a crafted image path or multicast setting, to execute arbitrary commands as root when the image is multicast.",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:A/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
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
      "url": "https://github.com/FOGProject/fogproject/security/advisories/GHSA-2w3h-w42x-ff5g",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142065",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-142065"
    },
    {
      "kind": "patch",
      "url": "https://github.com/FOGProject/fogproject/commit/19682c75d906b91e0e75ae329408bcc055f882e8",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/FOGProject/fogproject/commit/28e94ea42eadebe273ff715df48bac2d88f7110a",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/FOGProject/fogproject",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/FOGProject/fogproject/releases/tag/1.5.10.2149",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-02T12:17:23.287Z",
  "updatedAt": "2026-12-02T18:06:49.407Z",
  "firstSeenAt": "2026-12-02T17:59:21.075Z",
  "week": "2026-W49",
  "titleJa": "4.5.10.2149以前のFOGプロジェクトおよび1.6.0-alpha.980以前の1.6.0-beta.2765には、MulticastTask.comでOSコマンドインジェクション脆弱性が含まれている。",
  "summaryJa": "1.5.10.2149以前のFOGプロジェクトおよび1.6.0-beta.2765以前の1.6.0-alpha.980には、マルチキャストTask::getCMD()のマルチキャストTask.class.phpにOSコマンドインジェクション脆弱性が含まれている。"
}
---

# 4\.5\.10\.2149以前のFOGプロジェクトおよび1\.6\.0\-alpha\.980以前の1\.6\.0\-beta\.2765には、MulticastTask\.comでOSコマンドインジェクション脆弱性が含まれている。

- **ID**: CVE\-2026\-142065
- **危険度**: High（重要） (CVSS 8.8)
- **言語**: PHP
- **公開**: 2026-12-02

## 概要（機械翻訳）

1\.5\.10\.2149以前のFOGプロジェクトおよび1\.6\.0\-beta\.2765以前の1\.6\.0\-alpha\.980には、マルチキャストTask\:\:getCMD\(\)のマルチキャストTask\.class\.phpにOSコマンドインジェクション脆弱性が含まれている。

## 原文

FOG Project before 1\.5\.10\.2149 and 1\.6\.0\-alpha\.980 before 1\.6\.0\-beta\.2765 contains an OS command injection vulnerability in MulticastTask\:\:getCMD\(\) in multicasttask\.class\.php, which interpolates the image path, image filenames, and multicast settings unescaped into the udp\-sender command line that the root FOGMulticastManager service runs through proc\_open\(\)\. Attackers on the imaging network can plant a filename containing shell metacharacters in an image directory through the world\-writable NFS export, and authenticated users can supply a crafted image path or multicast setting, to execute arbitrary commands as root when the image is multicast\.

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/FOGProject/fogproject/security/advisories/GHSA-2w3h-w42x-ff5g>)
- [NVD CVE\-2026\-142065](<https://nvd.nist.gov/vuln/detail/CVE-2026-142065>)
- [修正 \(github\.com\)](<https://github.com/FOGProject/fogproject/commit/19682c75d906b91e0e75ae329408bcc055f882e8>)
- [修正 \(github\.com\)](<https://github.com/FOGProject/fogproject/commit/28e94ea42eadebe273ff715df48bac2d88f7110a>)
- [github\.com](<https://github.com/FOGProject/fogproject>)
- [github\.com](<https://github.com/FOGProject/fogproject/releases/tag/1.5.10.2149>)
