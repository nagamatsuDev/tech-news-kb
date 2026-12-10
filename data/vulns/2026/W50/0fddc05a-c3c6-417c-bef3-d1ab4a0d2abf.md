---
{
  "uuid": "0fddc05a-c3c6-417c-bef3-d1ab4a0d2abf",
  "ids": [
    "CVE-2026-136897"
  ],
  "title": "The MP3 Audio Player – Music Player, Podcast Player & Radio by Sonaar plugin for WordPress is vulnerable to authorization bypass in all v...",
  "summary": "The MP3 Audio Player – Music Player, Podcast Player & Radio by Sonaar plugin for WordPress is vulnerable to authorization bypass in all versions up to, and including, 5.17.1. This is due to the plugin not properly verifying that a user is authorized to perform an action. This makes it possible for unauthenticated attackers to retrieve the value of any arbitrary post meta key — including private custom fields and sensitive third-party plugin configuration values stored as post meta — from any published post. The disclosure is limited to published, publicly viewable posts; unpublished, private, password-protected, and draft posts are not reachable due to existing post_status and can_read_playlist_post() checks.",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N",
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
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-136897",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-136897"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/mp3-music-player-by-sonaar/tags/5.17.1/includes/class-sonaar-music-widget.php#L3071",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/mp3-music-player-by-sonaar/tags/5.17.1/includes/class-sonaar-music-widget.php#L3116",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/mp3-music-player-by-sonaar/tags/5.17.1/includes/class-sonaar-music-widget.php#L4416",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/mp3-music-player-by-sonaar/tags/5.17.1/includes/class-sonaar-music-widget.php#L48",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/changeset?reponame=&old=3827462%40mp3-music-player-by-sonaar&new=3827462%40mp3-music-player-by-sonaar",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-09T12:17:14.693Z",
  "updatedAt": "2026-12-09T15:18:14.770Z",
  "firstSeenAt": "2026-12-10T11:02:15.863Z",
  "week": "2026-W50"
}
---

# The MP3 Audio Player – Music Player, Podcast Player &amp; Radio by Sonaar plugin for WordPress is vulnerable to authorization bypass in all v\.\.\.

- **ID**: CVE\-2026\-136897
- **危険度**: High（重要） (CVSS 7.5)
- **言語**: PHP
- **公開**: 2026-12-09

## 原文

The MP3 Audio Player – Music Player, Podcast Player &amp; Radio by Sonaar plugin for WordPress is vulnerable to authorization bypass in all versions up to, and including, 5\.17\.1\. This is due to the plugin not properly verifying that a user is authorized to perform an action\. This makes it possible for unauthenticated attackers to retrieve the value of any arbitrary post meta key — including private custom fields and sensitive third\-party plugin configuration values stored as post meta — from any published post\. The disclosure is limited to published, publicly viewable posts; unpublished, private, password\-protected, and draft posts are not reachable due to existing post\_status and can\_read\_playlist\_post\(\) checks\.

## リンク

- [NVD CVE\-2026\-136897](<https://nvd.nist.gov/vuln/detail/CVE-2026-136897>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/mp3-music-player-by-sonaar/tags/5.17.1/includes/class-sonaar-music-widget.php#L3071>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/mp3-music-player-by-sonaar/tags/5.17.1/includes/class-sonaar-music-widget.php#L3116>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/mp3-music-player-by-sonaar/tags/5.17.1/includes/class-sonaar-music-widget.php#L4416>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/mp3-music-player-by-sonaar/tags/5.17.1/includes/class-sonaar-music-widget.php#L48>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/changeset?reponame=&old=3827462%40mp3-music-player-by-sonaar&new=3827462%40mp3-music-player-by-sonaar>)
