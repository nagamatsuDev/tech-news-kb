---
{
  "uuid": "5f52b9fa-ef7a-45e8-aebc-3d73fb9aafd4",
  "ids": [
    "CVE-2026-147763"
  ],
  "title": "The GiveWP – Donation Plugin and Fundraising Platform plugin for WordPress is vulnerable to Privilege Escalation via Administrator Accoun...",
  "summary": "The GiveWP – Donation Plugin and Fundraising Platform plugin for WordPress is vulnerable to Privilege Escalation via Administrator Account Takeover in all versions up to, and including, 4.21.1 This is due to the `give_action=preview_email` endpoint reading the target `user_id` directly from the GET parameter in `Give_Email_Notification::preview_email_template_tags()` and passing it to `give_get_reset_password_url()` — which calls WordPress core's `get_password_reset_key()` for any user the requester names and echoes the resulting `wp-login.php?action=rp&key=...&login=<victim>` URL back in the preview HTML response — without any ownership or authorization check verifying that the requesting user has rights over the targeted account; `absint()` is applied to the parameter but only coerces it to an integer and does not restrict which user ID may be targeted. This makes it possible for authenticated attackers with GiveWP Manager-level access (the `manage_give_settings` capability) and above to supply an arbitrary `user_id` — such as `1` for an administrator — receive a cryptographically valid password reset URL in the response, and use it to set a new password and take over that administrator account. The endpoint is gated by the `manage_give_settings` capability and a `give-preview-email` nonce, but both are freely available to the GiveWP Manager custom role via the Give email settings page; that role intentionally lacks the `edit_users` and `promote_users` capabilities WordPress would normally require to act on another user's account. Successful exploitation gives the attacker control of a distinct, already-privileged administrator account; it does not promote the attacker's original account.",
  "titleJa": "GiveWP – WordPressのための寄付プラグインおよび募金プラットフォームプラグインは、管理者アカウントを介してプライベートエスカレーションを可能とします。",
  "summaryJa": "GiveWP – 寄付 プラグインおよび資金集め プラットフォーム プラグイン for WordPress は、すべてのバージョンの管理者アカウントによるエスカレーションを特権にします。 4.21.1 これは、 `give_action=preview_email` のエンドポイントが `user_id` をGive_Email_Notification::preview_email_template_tags()` のGive_Email_Notification::preview_email_template_tags()` のGive_email_tags()` で直接読み込んで `give_get_reset_password_url()` に渡します。",
  "translation": "machine",
  "severity": "high",
  "cvssScore": 8.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147763",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-147763"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/give/tags/4.20.0.1/includes/admin/emails/abstract-email-notification.php#L873",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/give/tags/4.20.0.1/includes/admin/emails/abstract-email-notification.php#L939",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/give/tags/4.20.0.1/includes/admin/emails/class-email-notification-util.php#L216",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/give/tags/4.20.0.1/includes/admin/emails/class-email-notifications.php#L313",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    },
    {
      "kind": "reference",
      "url": "https://plugins.trac.wordpress.org/browser/give/tags/4.20.0.1/includes/emails/class-give-email-tags.php#L1490",
      "host": "plugins.trac.wordpress.org",
      "label": "plugins.trac.wordpress.org"
    }
  ],
  "publishedAt": "2026-12-23T05:19:53.020Z",
  "updatedAt": "2026-12-23T13:18:11.193Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# GiveWP – WordPressのための寄付プラグインおよび募金プラットフォームプラグインは、管理者アカウントを介してプライベートエスカレーションを可能とします。

- **ID**: CVE\-2026\-147763
- **危険度**: High（重要） (CVSS 8.8)
- **言語**: PHP
- **公開**: 2026-12-23

## 概要（機械翻訳）

GiveWP – 寄付 プラグインおよび資金集め プラットフォーム プラグイン for WordPress は、すべてのバージョンの管理者アカウントによるエスカレーションを特権にします。 4\.21\.1 これは、 \`give\_action\=preview\_email\` のエンドポイントが \`user\_id\` をGive\_Email\_Notification\:\:preview\_email\_template\_tags\(\)\` のGive\_Email\_Notification\:\:preview\_email\_template\_tags\(\)\` のGive\_email\_tags\(\)\` で直接読み込んで \`give\_get\_reset\_password\_url\(\)\` に渡します。

## 原文

The GiveWP – Donation Plugin and Fundraising Platform plugin for WordPress is vulnerable to Privilege Escalation via Administrator Account Takeover in all versions up to, and including, 4\.21\.1 This is due to the \`give\_action\=preview\_email\` endpoint reading the target \`user\_id\` directly from the GET parameter in \`Give\_Email\_Notification\:\:preview\_email\_template\_tags\(\)\` and passing it to \`give\_get\_reset\_password\_url\(\)\` — which calls WordPress core's \`get\_password\_reset\_key\(\)\` for any user the requester names and echoes the resulting \`wp\-login\.php?action\=rp&amp;key\=\.\.\.&amp;login\=&lt;victim&gt;\` URL back in the preview HTML response — without any ownership or authorization check verifying that the requesting user has rights over the targeted account; \`absint\(\)\` is applied to the parameter but only coerces it to an integer and does not restrict which user ID may be targeted\. This makes it possible for authenticated attackers with GiveWP Manager\-level access \(the \`manage\_give\_settings\` capability\) and above to supply an arbitrary \`user\_id\` — such as \`1\` for an administrator — receive a cryptographically valid password reset URL in the response, and use it to set a new password and take over that administrator account\. The endpoint is gated by the \`manage\_give\_settings\` capability and a \`give\-preview\-email\` nonce, but both are freely available to the GiveWP Manager custom role via the Give email settings page; that role intentionally lacks the \`edit\_users\` and \`promote\_users\` capabilities WordPress would normally require to act on another user's account\. Successful exploitation gives the attacker control of a distinct, already\-privileged administrator account; it does not promote the attacker's original account\.

## リンク

- [NVD CVE\-2026\-147763](<https://nvd.nist.gov/vuln/detail/CVE-2026-147763>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/give/tags/4.20.0.1/includes/admin/emails/abstract-email-notification.php#L873>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/give/tags/4.20.0.1/includes/admin/emails/abstract-email-notification.php#L939>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/give/tags/4.20.0.1/includes/admin/emails/class-email-notification-util.php#L216>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/give/tags/4.20.0.1/includes/admin/emails/class-email-notifications.php#L313>)
- [plugins\.trac\.wordpress\.org](<https://plugins.trac.wordpress.org/browser/give/tags/4.20.0.1/includes/emails/class-give-email-tags.php#L1490>)
