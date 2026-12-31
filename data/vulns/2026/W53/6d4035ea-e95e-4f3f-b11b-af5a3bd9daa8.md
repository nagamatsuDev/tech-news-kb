---
{
  "uuid": "6d4035ea-e95e-4f3f-b11b-af5a3bd9daa8",
  "ids": [
    "CVE-2026-61522"
  ],
  "title": "cohere-terrarium through 1.0.1 contains a sandbox escape vulnerability in its Pyodide-based Python sandbox that allows attackers who can ...",
  "summary": "cohere-terrarium through 1.0.1 contains a sandbox escape vulnerability in its Pyodide-based Python sandbox that allows attackers who can submit code for execution to run arbitrary code on the host. The ctypes module is not blocked, so sandboxed code can call ctypes.CDLL(None) to load the main program's symbol table and invoke emscripten_run_script and related functions, which execute arbitrary JavaScript in the host Node.js process. The project is no longer maintained and the repository is archived.",
  "titleJa": ".cohere-terrarium through 1.0.1は、PydideベースのPythonサンドボックスにサンドボックスエスケープ脆弱性を備えており、攻撃者が.",
  "summaryJa": ".cohere-terrarium through 1.0.1は、PyodideベースのPythonサンドボックスにサンドボックスエスケープ脆弱性を含み、実行するためのコードを送信する攻撃者がホスト上でHg%のコードを実行することができる。は、.cohere-terrariumは、.cohere-terrariumのコードを実行する。は、.cohere-terrariumは、.。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。ctypesモジュールはブロックされないので、サンドボックス化されたコードはctypes.CDLL(None)を呼び出して、メインプログラムのシンボルテーブルをロードし、emscripten_run_scriptおよび関連する関数を呼び出すことができる。ホストNode.jsプロセスでJavaScriptを実行させる。..。........................................... # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # s 。'# ( ( # 。 。。 プロジェクトがメンテナンスされなくなり、リポジトリが達成される。は...。。。. プロジェクトが維持される。... プロジェクトが.. 完了。。. プロジェクト. プロジェクト. プロジェクト は.?. プロジェクト.? プロジェクト. プロジェクト は. 。. プロジェクト. プロジェクト. プロジェクト 。。 プロジェクト : プロジェクト プロジェクト は? は?。 は は?。 は は?。 は は は が?。。。。 は は は は? は?。。。 は は? は は? は? は? は? です。。。。。 は は は は は は は は が が です。。。。。。 は は は は は は は は は が が が は が は が が です。。。。。 は は は は は です。 は は です。。。。。。。。。。。。。。は は は は は は は は は 。は は は は は です。 は は は は が は が は です は が は です です が が が が が が が です。。 です です は です。。。。。。。 は は は は は は は 。は 。は 。       は 。  は  。。",
  "translation": "machine",
  "severity": "critical",
  "cvssScore": 9.8,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
  "os": [],
  "languages": [
    "JavaScript/TypeScript",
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
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-61522",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-61522"
    },
    {
      "kind": "reference",
      "url": "https://github.com/cohere-ai/cohere-terrarium",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://www.cyera.com/research/sandcastles-not-sandboxes-how-one-architectural-flaw-exposed-seven-products",
      "host": "www.cyera.com",
      "label": "www.cyera.com"
    },
    {
      "kind": "reference",
      "url": "https://www.vulncheck.com/advisories/cohere-terrarium-through-1.0.1-sandbox-escape-via-unrestricted-ctypes-module",
      "host": "www.vulncheck.com",
      "label": "www.vulncheck.com"
    }
  ],
  "publishedAt": "2026-12-29T21:18:49.303Z",
  "updatedAt": "2026-12-30T19:18:59.527Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# \.cohere\-terrarium through 1\.0\.1は、PydideベースのPythonサンドボックスにサンドボックスエスケープ脆弱性を備えており、攻撃者が\.

- **ID**: CVE\-2026\-61522
- **危険度**: Critical（緊急） (CVSS 9.8)
- **言語**: JavaScript/TypeScript, Python
- **公開**: 2026-12-29

## 概要（機械翻訳）

\.cohere\-terrarium through 1\.0\.1は、PyodideベースのPythonサンドボックスにサンドボックスエスケープ脆弱性を含み、実行するためのコードを送信する攻撃者がホスト上でHg%のコードを実行することができる。は、\.cohere\-terrariumは、\.cohere\-terrariumのコードを実行する。は、\.cohere\-terrariumは、\.。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。ctypesモジュールはブロックされないので、サンドボックス化されたコードはctypes\.CDLL\(None\)を呼び出して、メインプログラムのシンボルテーブルをロードし、emscripten\_run\_scriptおよび関連する関数を呼び出すことができる。ホストNode\.jsプロセスでJavaScriptを実行させる。\.\.。\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\.\. \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# \# s 。'\# \( \( \# 。 。。 プロジェクトがメンテナンスされなくなり、リポジトリが達成される。は\.\.\.。。。\. プロジェクトが維持される。\.\.\. プロジェクトが\.\. 完了。。\. プロジェクト\. プロジェクト\. プロジェクト は\.?\. プロジェクト\.? プロジェクト\. プロジェクト は\. 。\. プロジェクト\. プロジェクト\. プロジェクト 。。 プロジェクト \: プロジェクト プロジェクト は? は?。 は は?。 は は?。 は は は が?。。。。 は は は は? は?。。。 は は? は は? は? は? は? です。。。。。 は は は は は は は は が が です。。。。。。 は は は は は は は は は が が が は が は が が です。。。。。 は は は は は です。 は は です。。。。。。。。。。。。。。は は は は は は は は は 。は は は は は です。 は は は は が は が は です は が は です です が が が が が が が です。。 です です は です。。。。。。。 は は は は は は は 。は 。は 。       は 。  は  。。

## 原文

cohere\-terrarium through 1\.0\.1 contains a sandbox escape vulnerability in its Pyodide\-based Python sandbox that allows attackers who can submit code for execution to run arbitrary code on the host\. The ctypes module is not blocked, so sandboxed code can call ctypes\.CDLL\(None\) to load the main program's symbol table and invoke emscripten\_run\_script and related functions, which execute arbitrary JavaScript in the host Node\.js process\. The project is no longer maintained and the repository is archived\.

## リンク

- [NVD CVE\-2026\-61522](<https://nvd.nist.gov/vuln/detail/CVE-2026-61522>)
- [github\.com](<https://github.com/cohere-ai/cohere-terrarium>)
- [www\.cyera\.com](<https://www.cyera.com/research/sandcastles-not-sandboxes-how-one-architectural-flaw-exposed-seven-products>)
- [www\.vulncheck\.com](<https://www.vulncheck.com/advisories/cohere-terrarium-through-1.0.1-sandbox-escape-via-unrestricted-ctypes-module>)
