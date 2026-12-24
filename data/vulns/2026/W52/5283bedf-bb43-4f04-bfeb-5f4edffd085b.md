---
{
  "uuid": "5283bedf-bb43-4f04-bfeb-5f4edffd085b",
  "ids": [
    "CVE-2026-14284"
  ],
  "title": "A vulnerability in keras-team/keras versions prior to 3.12.3 and 3.15.0 allows for arbitrary code execution when deserializing attacker-c...",
  "summary": "A vulnerability in keras-team/keras versions prior to 3.12.3 and 3.15.0 allows for arbitrary code execution when deserializing attacker-controlled configurations using keras.Model.from_config() or keras.Sequential.from_config(). Specifically, a Lambda layer configuration that omits the 'module' key is routed to a legacy deserializer, which fails to enforce safe-mode protections. This results in the execution of marshalled Python bytecode during model graph construction. The issue arises because the safe_mode parameter defaults to None, which is treated as falsy, allowing the deserialization to proceed without safeguards. Other deserialization methods, such as keras.saving.load_model() and keras.models.model_from_json(), are not affected as they establish a SafeModeScope(True).",
  "titleJa": "より前のkeras-team/kerasバージョンでは、.12.3および.15.0以前の脆弱性により、攻撃者のC-Cをデシリアライズする際にHgbitraryコードを実行できる。",
  "summaryJa": "より前のkeras-team/kerasバージョンでは、.12.3および3.15.0以前の脆弱性により、keras.Model.from_config()またはkeras.Sequential.from_config()を使用して攻撃者制御構成をデシリアライズする際に、Hgbitraryコードを実行できる。。。。。。。。。。。。。。。。。。。。。。。。。。具体的には、'module'キーを省略したLambdaレイヤ構成は、セーフモード保護を強制しないレガシーデシリアライザにルーティングされる。は、\"mode\"キーのセットが実行されない。モジュールは、\"mode\"のサブモジュールのロードを強制しない。は、\"mode\"のデシリアライザが、\"mode\"のロードを強制しない。は、\"mode-mode-security\"の拡張子である。は、\"mode-security-policy-message-message-message-file-file-to-to-code-to-to-code-to-code-to-to-code-to-to-code-が、\"モジュールの複数ある。これにより、モデルグラフ構築中にマーシャルされたPythonバイトコードを実行する。)。。 )。 ) ) ) 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "Python"
  ],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-14284",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-14284"
    },
    {
      "kind": "patch",
      "url": "https://github.com/keras-team/keras/commit/55888d3becbdbb45dc16a55b489900f911e2dde5",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://huntr.com/bounties/98fde685-0b1d-47d0-a477-805715c3de62",
      "host": "huntr.com",
      "label": "huntr.com"
    }
  ],
  "publishedAt": "2026-12-23T14:19:28.467Z",
  "updatedAt": "2026-12-23T15:20:21.210Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# より前のkeras\-team/kerasバージョンでは、\.12\.3および\.15\.0以前の脆弱性により、攻撃者のC\-Cをデシリアライズする際にHgbitraryコードを実行できる。

- **ID**: CVE\-2026\-14284
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: Python
- **公開**: 2026-12-23

## 概要（機械翻訳）

より前のkeras\-team/kerasバージョンでは、\.12\.3および3\.15\.0以前の脆弱性により、keras\.Model\.from\_config\(\)またはkeras\.Sequential\.from\_config\(\)を使用して攻撃者制御構成をデシリアライズする際に、Hgbitraryコードを実行できる。。。。。。。。。。。。。。。。。。。。。。。。。。具体的には、'module'キーを省略したLambdaレイヤ構成は、セーフモード保護を強制しないレガシーデシリアライザにルーティングされる。は、"mode"キーのセットが実行されない。モジュールは、"mode"のサブモジュールのロードを強制しない。は、"mode"のデシリアライザが、"mode"のロードを強制しない。は、"mode\-mode\-security"の拡張子である。は、"mode\-security\-policy\-message\-message\-message\-file\-file\-to\-to\-code\-to\-to\-code\-to\-code\-to\-to\-code\-to\-to\-code\-が、"モジュールの複数ある。これにより、モデルグラフ構築中にマーシャルされたPythonバイトコードを実行する。\)。。 \)。 \) \) \) 。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。

## 原文

A vulnerability in keras\-team/keras versions prior to 3\.12\.3 and 3\.15\.0 allows for arbitrary code execution when deserializing attacker\-controlled configurations using keras\.Model\.from\_config\(\) or keras\.Sequential\.from\_config\(\)\. Specifically, a Lambda layer configuration that omits the 'module' key is routed to a legacy deserializer, which fails to enforce safe\-mode protections\. This results in the execution of marshalled Python bytecode during model graph construction\. The issue arises because the safe\_mode parameter defaults to None, which is treated as falsy, allowing the deserialization to proceed without safeguards\. Other deserialization methods, such as keras\.saving\.load\_model\(\) and keras\.models\.model\_from\_json\(\), are not affected as they establish a SafeModeScope\(True\)\.

## リンク

- [NVD CVE\-2026\-14284](<https://nvd.nist.gov/vuln/detail/CVE-2026-14284>)
- [修正 \(github\.com\)](<https://github.com/keras-team/keras/commit/55888d3becbdbb45dc16a55b489900f911e2dde5>)
- [huntr\.com](<https://huntr.com/bounties/98fde685-0b1d-47d0-a477-805715c3de62>)
