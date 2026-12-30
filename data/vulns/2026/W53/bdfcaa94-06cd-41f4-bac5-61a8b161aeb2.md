---
{
  "uuid": "bdfcaa94-06cd-41f4-bac5-61a8b161aeb2",
  "ids": [
    "CVE-2026-162186",
    "GHSA-fjhj-hvgg-j937"
  ],
  "title": "OpenTelemetry-Go: OTLP retry budget bypass on saturated throttle can block exports",
  "summary": "## Summary A retryable OTLP response can make the exporter retry loop bypass `RetryConfig.MaxElapsedTime`. In current HTTP exporter releases, a parseable `Retry-After` value of at least 9,223,372,037 seconds, or a sufficiently distant HTTP date, becomes `math.MaxInt64` as a `time.Duration`. The loop checks `elapsed + throttle > maxElapsedTime`; that addition overflows, so it starts an effectively 292-year wait instead of rejecting a delay beyond the retry budget. With OpenTelemetry Go v1.47.0's HTTP exporters, a synchronous trace export without a caller deadline can therefore block `span.End()",
  "translation": "none",
  "severity": "medium",
  "cvssVector": "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N",
  "os": [],
  "languages": [
    "Go"
  ],
  "products": [],
  "packages": [
    {
      "ecosystem": "Go",
      "name": "go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc",
      "vulnerableRange": ">= 1.0.0-RC1, < 1.48.0",
      "fixedVersion": "1.48.0"
    },
    {
      "ecosystem": "Go",
      "name": "go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp",
      "vulnerableRange": ">= 1.0.0-RC2, < 1.48.0",
      "fixedVersion": "1.48.0"
    },
    {
      "ecosystem": "Go",
      "name": "go.opentelemetry.io/otel/exporters/otlp/otlpmetric/otlpmetricgrpc",
      "vulnerableRange": ">= 0.21.0, < 1.48.0",
      "fixedVersion": "1.48.0"
    },
    {
      "ecosystem": "Go",
      "name": "go.opentelemetry.io/otel/exporters/otlp/otlpmetric/otlpmetrichttp",
      "vulnerableRange": ">= 0.26.0, < 1.48.0",
      "fixedVersion": "1.48.0"
    },
    {
      "ecosystem": "Go",
      "name": "go.opentelemetry.io/otel/exporters/otlp/otlplog/otlploggrpc",
      "vulnerableRange": ">= 0.5.0, < 0.24.0",
      "fixedVersion": "0.24.0"
    },
    {
      "ecosystem": "Go",
      "name": "go.opentelemetry.io/otel/exporters/otlp/otlplog/otlploghttp",
      "vulnerableRange": ">= 0.2.0-alpha, < 0.24.0",
      "fixedVersion": "0.24.0"
    },
    {
      "ecosystem": "Go",
      "name": "go.opentelemetry.io/otel/exporters/otlp/otlptrace",
      "vulnerableRange": ">= 1.0.0-RC1, < 1.3.0"
    },
    {
      "ecosystem": "Go",
      "name": "go.opentelemetry.io/otel/exporters/otlp/otlpmetric",
      "vulnerableRange": ">= 0.21.0, < 0.26.0"
    },
    {
      "ecosystem": "Go",
      "name": "go.opentelemetry.io/otel/exporters/otlp/internal/retry",
      "vulnerableRange": ">= 1.3.0, <= 1.17.0"
    }
  ],
  "sources": [
    "ghsa"
  ],
  "links": [
    {
      "kind": "vendor",
      "url": "https://github.com/open-telemetry/opentelemetry-go/security/advisories/GHSA-fjhj-hvgg-j937",
      "host": "github.com",
      "label": "ベンダー発表 (github.com)"
    },
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162186",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-162186"
    },
    {
      "kind": "detail",
      "url": "https://github.com/advisories/GHSA-fjhj-hvgg-j937",
      "host": "github.com",
      "label": "GitHub Advisory GHSA-fjhj-hvgg-j937"
    },
    {
      "kind": "patch",
      "url": "https://github.com/open-telemetry/opentelemetry-go/pull/9632",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/open-telemetry/opentelemetry-go/commit/46cb0502fa0e4f7f3ace44d9f6bea9f0f24b402c",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "reference",
      "url": "https://github.com/open-telemetry/opentelemetry-go/issues/8781",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/open-telemetry/opentelemetry-go/releases/tag/exporters/otlp/otlplog/otlploggrpc/v0.24.0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/open-telemetry/opentelemetry-go/releases/tag/exporters/otlp/otlptrace/otlptracehttp/v1.48.0",
      "host": "github.com",
      "label": "github.com"
    },
    {
      "kind": "reference",
      "url": "https://github.com/open-telemetry/opentelemetry-go/releases/tag/v1.48.0",
      "host": "github.com",
      "label": "github.com"
    }
  ],
  "publishedAt": "2026-12-29T23:13:48Z",
  "updatedAt": "2026-12-29T23:13:53Z",
  "firstSeenAt": "2026-12-30T03:14:33.464Z",
  "week": "2026-W53"
}
---

# OpenTelemetry\-Go\: OTLP retry budget bypass on saturated throttle can block exports

- **ID**: CVE\-2026\-162186 / GHSA\-fjhj\-hvgg\-j937
- **危険度**: Medium（警告）
- **言語**: Go
- **パッケージ**: Go/go\.opentelemetry\.io/otel/exporters/otlp/otlptrace/otlptracegrpc &gt;\= 1\.0\.0\-RC1, &lt; 1\.48\.0 → 1\.48\.0, Go/go\.opentelemetry\.io/otel/exporters/otlp/otlptrace/otlptracehttp &gt;\= 1\.0\.0\-RC2, &lt; 1\.48\.0 → 1\.48\.0, Go/go\.opentelemetry\.io/otel/exporters/otlp/otlpmetric/otlpmetricgrpc &gt;\= 0\.21\.0, &lt; 1\.48\.0 → 1\.48\.0, Go/go\.opentelemetry\.io/otel/exporters/otlp/otlpmetric/otlpmetrichttp &gt;\= 0\.26\.0, &lt; 1\.48\.0 → 1\.48\.0, Go/go\.opentelemetry\.io/otel/exporters/otlp/otlplog/otlploggrpc &gt;\= 0\.5\.0, &lt; 0\.24\.0 → 0\.24\.0, Go/go\.opentelemetry\.io/otel/exporters/otlp/otlplog/otlploghttp &gt;\= 0\.2\.0\-alpha, &lt; 0\.24\.0 → 0\.24\.0, Go/go\.opentelemetry\.io/otel/exporters/otlp/otlptrace &gt;\= 1\.0\.0\-RC1, &lt; 1\.3\.0, Go/go\.opentelemetry\.io/otel/exporters/otlp/otlpmetric &gt;\= 0\.21\.0, &lt; 0\.26\.0, Go/go\.opentelemetry\.io/otel/exporters/otlp/internal/retry &gt;\= 1\.3\.0, &lt;\= 1\.17\.0
- **公開**: 2026-12-29

## 原文

\#\# Summary A retryable OTLP response can make the exporter retry loop bypass \`RetryConfig\.MaxElapsedTime\`\. In current HTTP exporter releases, a parseable \`Retry\-After\` value of at least 9,223,372,037 seconds, or a sufficiently distant HTTP date, becomes \`math\.MaxInt64\` as a \`time\.Duration\`\. The loop checks \`elapsed \+ throttle &gt; maxElapsedTime\`; that addition overflows, so it starts an effectively 292\-year wait instead of rejecting a delay beyond the retry budget\. With OpenTelemetry Go v1\.47\.0's HTTP exporters, a synchronous trace export without a caller deadline can therefore block \`span\.End\(\)

## リンク

- [ベンダー発表 \(github\.com\)](<https://github.com/open-telemetry/opentelemetry-go/security/advisories/GHSA-fjhj-hvgg-j937>)
- [NVD CVE\-2026\-162186](<https://nvd.nist.gov/vuln/detail/CVE-2026-162186>)
- [GitHub Advisory GHSA\-fjhj\-hvgg\-j937](<https://github.com/advisories/GHSA-fjhj-hvgg-j937>)
- [修正 \(github\.com\)](<https://github.com/open-telemetry/opentelemetry-go/pull/9632>)
- [修正 \(github\.com\)](<https://github.com/open-telemetry/opentelemetry-go/commit/46cb0502fa0e4f7f3ace44d9f6bea9f0f24b402c>)
- [github\.com](<https://github.com/open-telemetry/opentelemetry-go/issues/8781>)
- [github\.com](<https://github.com/open-telemetry/opentelemetry-go/releases/tag/exporters/otlp/otlplog/otlploggrpc/v0.24.0>)
- [github\.com](<https://github.com/open-telemetry/opentelemetry-go/releases/tag/exporters/otlp/otlptrace/otlptracehttp/v1.48.0>)
- [github\.com](<https://github.com/open-telemetry/opentelemetry-go/releases/tag/v1.48.0>)
