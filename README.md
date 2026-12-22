# CivicDataForge — Official Public-Records Data for AI Agents

**Inspect live 5-row outputs before running an Actor:** Browse all 30 commercial products and open capped live `REPORT.html` briefs and `LEADS-READY.csv` previews at the **[CivicDataForge Data Shop](https://civicdataforge.steellantern.com/data-shop)**. Every Actor run now saves a printable `REPORT.html` executive sheet and `LEADS-READY.csv` flat export in the run's Key-Value Store, and `civicdataforge-mcp` v1.5.0 returns both `reportUrl` and `csvUrl` directly in the MCP response.

**v1.5.0 stdio gateway (16 tools):** Now includes direct MCP tools for `india-company-registry` (3.73M MCA + 421k live GLEIF + 2,650+ live NSE with zero third-party API key), `cross-border-restricted-party-evidence` (live 26k+ row U.S. ITA CSL / OFAC / BIS screening), `used-equipment-sold-comps`, `bulk-email-verifier-deliverability` (live MX + SPF + DMARC), `commercial-lease-change-watch`, and `mobile-release-incident-feed`, alongside the original 10 government-record tools.

**Start with a free permit check.** Search the issuing agency's published list for one public address and keep the source link with your result. [Run the hosted MCP example](agents.md) · [Agent discovery index](llms.txt).

Developer guides: [discover tools before billing](https://github.com/steel-lantern/civicdataforge-mcp/blob/main/guides/discovery-before-billing.md) · [inspect the Bengaluru sample](https://github.com/steel-lantern/civicdataforge-mcp/blob/main/guides/bengaluru-sample.md).

Export official Chicago inspection records or compare inspections across a list of exact restaurant locations. [Restaurant inspection monitoring on Apify](guides/restaurant-inspection-monitoring.md)

Use a public repository shortlist to track changes. [GitHub Repo Discovery & Watch pilot](guides/github-repo-discovery-watch.md)

Find a live data Actor by task and copy its exact identifier. [Apify tool catalog for agents](guides/apify-agent-catalog.md) · [JSON catalog](guides/apify-agent-catalog.json)

**For operators:** [find a first-run Apify workflow by the job you need done](guides/apify-workflows-by-job.md)—property and local operations, registry research, media and publishing, and commerce.

Start with the right records: [Florida license vs. city permit, and how to report a missing record](guides/public-records-no-match.md).

Use a stable identifier when names collide: [reported music publishing shares and Norwegian supplier registry checks](guides/verify-record-identities.md).

n8n: install our community node, `n8n-nodes-civicdataforge-rental-permits` (Settings → Community nodes), to list coverage, check addresses, read rule changes and prepare orders · [node guide](https://github.com/steel-lantern/n8n-nodes-civicdataforge-permits#readme). No install: [download the free-quote workflow file](guides/n8n/civicdataforge-free-quote.workflow.json) and choose Import from File · [setup and result guide](guides/n8n/README.md). Validate one public property request before a separate purchase; no credentials, evidence retrieval or automatic purchase in this bounded client.

**Start with one request:** [try the no-charge input and purchase-option check](https://civicdataforge.steellantern.com/connect-agent?utm_source=github&utm_medium=developer&utm_campaign=first_request_20260925#try-request), or [copy the cURL walkthrough](guides/first-request.md). This validates request syntax and current purchase options; it does not retrieve evidence, establish record coverage, or initiate payment.

[![AllMCPs Verified](https://allmcps.com/api/badge/civicdataforge-government-evidence)](https://allmcps.com/mcp/civicdataforge-government-evidence?verify=6641b3ab-b25c-4414-a18a-8dfc47acf45e)

CivicDataForge gives MCP-compatible agents structured access to official government records through a stable
credential-safe MCP relay backed by Apify. The official bundle exposes ten focused tools across unified evidence routing, property compliance, healthcare
integrity, regulated-facility safety, and Norwegian company evidence. Additional research products remain discoverable in the public
catalog without bloating the default MCP tool set.

Website: <https://civicdataforge.steellantern.com>

Government data catalog: <https://civicdataforge.steellantern.com/government-data-api>

Machine-readable catalog: <https://civicdataforge.steellantern.com/api-catalog.json>

Apify Store: <https://apify.com/civicdataforge>

Live STR proof: <https://apify.com/civicdataforge/str-permit-registry/examples/check-orlando-str-permits>

**Checking an Austin short-term rental?** [Start with the Austin guide](https://civicdataforge.steellantern.com/str-permit-data?ref=github-austin#austin-rentals) for the City's free jurisdiction and licensing tools. The [paid Austin Apify example](https://apify.com/civicdataforge/str-permit-registry/examples/austin-rental-permit-street-block-audit) uses two fictional addresses to show the report. Austin's public feed provides street-block candidates for review; it cannot confirm an exact address, current license status, or expiration. A missing candidate does not establish that a property is unlicensed.

Dated product proof: <https://civicdataforge.steellantern.com/proof>

## Pricing at a glance

Tool discovery and the request check are free. Evidence calls are paid per result:

- Apify Store (Government Evidence Gateway): $0.01 per Actor start plus $0.10 per evidence packet on Apify's Free plan, lower on paid Apify plans.
- AWS Marketplace API/MCP: $0.10 per successful evidence request; failed requests and idempotent retries are not billed.
- One-off audits and weekly permit monitoring are also available.

Current prices and terms: <https://civicdataforge.steellantern.com/pricing>

## Add the remote MCP server

Use this Streamable HTTP endpoint:

```text
https://civicdataforge.steellantern.com/mcp
```

In Claude Code:

```bash
claude mcp add --transport http civicdataforge https://civicdataforge.steellantern.com/mcp
```

Public `initialize` and `tools/list` discovery work without a credential. The hosted gateway supports two explicit caller-owned paths:

- For CivicDataForge's metered hosted evidence gateway, send the issued CivicDataForge key as either `Authorization: Bearer YOUR_CIVICDATAFORGE_KEY` or `X-CivicDataForge-Key: YOUR_CIVICDATAFORGE_KEY`.
- For direct Apify-backed Actor calls, send your own Apify token in `X-Apify-Token`:

```text
X-Apify-Token: YOUR_APIFY_TOKEN
```

The hosted CivicDataForge path meters successful bounded evidence requests through its active commercial route;
direct Actor calls remain caller-owned Apify usage. Each Actor has its own pricing, input schema, source notes,
and usage limits on its Store page. Never send a CivicDataForge key to an Actor endpoint. On the shared remote
MCP endpoint, keep the credential types in their documented headers and never send both in one request.

## Run the installable stdio gateway

This repository also contains a credential-safe stdio distribution for MCP clients and Glama deployments.
Its ten schemas are available during discovery without a credential. Calls require the installing user's
own `APIFY_TOKEN`; the gateway never embeds a developer token and never returns the token in results.

```bash
npm ci
APIFY_TOKEN=YOUR_APIFY_TOKEN npm start
```

For an MCP client, use `node /absolute/path/to/server.mjs` as the command and supply `APIFY_TOKEN` through
the client's secret environment configuration. Successful calls return the Apify run ID, dataset ID, status,
and up to 1,000 dataset rows. Larger outputs remain available from the caller-owned Apify dataset.

### Portable GitHub and ModelScope configuration

MCP clients and ModelScope can install the open bridge directly from the canonical GitHub repository. The
bridge does not contain a CivicDataForge or Apify credential. Tool discovery works without a token; each
caller supplies `APIFY_TOKEN` for actual Actor runs.

```json
{
  "mcpServers": {
    "civicdataforge": {
      "command": "npx",
      "args": ["-y", "github:steel-lantern/civicdataforge-mcp"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

This GitHub install route is the current portable STDIO path. Clients that support remote MCP directly can use
the hosted endpoint `https://civicdataforge.steellantern.com/mcp` described above instead.

## 简体中文：接入与使用边界

CivicDataForge 为支持 MCP 的智能体提供结构化政府公开记录。默认网关包含统一证据路由器与九个聚焦工具，覆盖
房产合规、医疗排除名单、受监管设施安全与挪威企业证据。每条结果都应保留官方来源链接、覆盖范围与对应
Actor 的数据限制；这些数据用于研究和合规辅助，不替代主管机关的最终认定。

当前可用的远程 Streamable HTTP 接入地址为：

```text
https://civicdataforge.steellantern.com/mcp
```

公开的 `initialize` 与 `tools/list` 无需凭证。首次使用可先访问 [免费请求检查](https://civicdataforge.steellantern.com/connect-agent#try-request)，它不检索记录，也不发起付款。
托管证据网关使用已激活的 CivicDataForge 密钥，通过 `Authorization: Bearer YOUR_CIVICDATAFORGE_KEY` 传递。
如选择直接运行 Apify Actor，则使用调用方自己的 `X-Apify-Token: YOUR_APIFY_TOKEN`。同一请求不要同时发送两类密钥。
CivicDataForge 不在仓库、npm 包或返回结果中嵌入发布者 Token。

简体中文完整接入手册提供两个从单一标识符到证据凭证的可复制路径：一个已支持美国辖区的
物业地址，以及一个印度公司 CIN。手册明确列出同步 REST 端点、输入、来源字段、新鲜度字段、
SHA-256 凭证和生产异步运行方式：

<https://civicdataforge.steellantern.com/zh-cn-developer>

机器可读版本：<https://civicdataforge.steellantern.com/zh-cn-developer.json>

印度公司 Actor 不在十工具默认网关中；需要时可通过统一证据路由器调用或单独加载：

```text
https://mcp.apify.com/?tools=civicdataforge/india-company-registry
```

该中文入口只提供现有美国房产证据和印度公司证据，不声称中国企业登记数据库、GSXT 批量
API 或中国本地官方记录覆盖。

ModelScope 与本地 MCP 客户端可直接从官方 GitHub 仓库安装开放网关：

```json
{
  "mcpServers": {
    "civicdataforge": {
      "command": "npx",
      "args": ["-y", "github:steel-lantern/civicdataforge-mcp"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

该 GitHub 安装方式和上方 Apify 托管网关均为当前可用路径。十个默认工具包括统一证据路由器、短租许可、佛罗里达州住宿执照、
房产违规、HHS-OIG LEIE 医疗排除名单、餐厅检查、多州与德州托育许可、EPA ECHO 设施证据和挪威企业证据。

挪威企业数据适用 NLOD 2.0，可在遵守署名、变更说明及其他许可条件下商业再利用；但若记录含个人数据，
购买方仍须针对自己的处理目的审查隐私义务与合法依据。该 Actor 排除自然人角色、联系人和街道地址行，
且不输出 KYC、采购、制裁或资格裁决。

这些工具不是消费者报告，不得作为信贷、保险、就业、住房或其他资格决定的唯一依据。
使用者应核对原始政府记录，并遵守每个数据源的适用条款和限制。

## Current tools

| Tool | What it returns | Typical workflow |
|---|---|---|
| `civicdataforge-evidence-gateway` | One minimized, rights-labeled packet across U.S., India, global screening, EPA, or China-facing intake tasks, with monitoring and optional transaction state | Route one identifier to the correct evidence workflow without losing provenance or uncertainty |
| `str-permit-registry` | Self-service address evidence decisions plus official STR permit/license records, dates, source links, and normalized jurisdiction fields across 121 sources in 120 US jurisdictions; Florida county records are state licenses, not municipal approvals | Property verification, portfolio research, registry monitoring, and municipal research |
| `fl-dbpr-vacation-rentals` | Florida DBPR lodging-license records across seven official district files | State-license validation and property diligence |
| `property-violations` | Normalized code and building-violation records from supported municipal sources | Property compliance research and monitoring |
| `leie-exclusion-screening` | HHS-OIG LEIE records filtered by name, NPI, state, specialty, or exclusion type | Healthcare compliance and credentialing support |
| `restaurant-inspection-scores` | Official restaurant inspection and violation records across seven supported jurisdictions | Facility safety research and monitoring |
| `multistate-childcare-licensing` | Supported state childcare licensing, inspection, and deficiency fields | Multi-state facility research |
| `texas-childcare-licensing` | Licensed childcare operations with inspection and deficiency fields where the state publishes them | Facility research and compliance support |
| `epa-echo-facility-compliance` | Bounded EPA ECHO facility identity, published compliance status, inspections, enforcement summaries, and evidence receipts | Facility research with environmental-safety verdict fixed to UNKNOWN |
| `norway-company-evidence` | Exact nine-digit organisation-number or bounded company-name evidence from Brønnøysundregistrene, with NLOD attribution, explicit match states, and receipt hashes | Norwegian entity verification, supplier onboarding evidence, and procurement research without an eligibility verdict |

The official bundle is intentionally limited to the unified gateway plus nine focused tools. India company-registry, cross-border restricted-party evidence, and NYC
film-permit products remain available through their Actor pages and focused suite-specific MCP URLs in the
public catalog.

### Norway source-rights and availability boundary

The Norway Actor uses the official Brønnøysundregistrene Central Coordinating Register for Legal Entities and labels output under the [Norwegian Licence for Open Government Data (NLOD) 2.0](https://data.norge.no/nlod/en/2.0). NLOD permits commercial copying, modification, combination, and distribution subject to attribution, change disclosure, and its exclusions. That permission does not replace a buyer-specific privacy and legal-basis review where a record bears personal data. The Actor deliberately omits natural-person roles, direct contacts, and street address lines.

The 2026-08-23 logged-out readback returned HTTP 200 for both the [public Store page](https://apify.com/civicdataforge/norway-company-evidence) and Actor API. The API identifies public Actor `L9veafufAtLFNgiWP` and binds both `latest` and `norway-public-candidate` to successful build `mnKblLCjPc0BdqrME`, version `0.1.3`. The provider deployment receipt records bounded owned canary run `6xyIIolQYf3d1u0KR` as `SUCCEEDED` with one exact-identifier `MATCH` for organisation number `974760673`; this is deployment verification, not external customer usage. The canary run and dataset objects are not public evidence surfaces—their logged-out API routes returned HTTP 403—so use the public Actor/API metadata plus caller-owned run receipts for downstream verification.

## Fastest proof path

**Check one property.** [Try the free address check](https://civicdataforge.steellantern.com/) or [inspect the Orlando example on Apify](https://apify.com/civicdataforge/str-permit-registry/examples/check-orlando-str-permits). Review the listed fees before starting an Actor run.

**Compare markets without starting a run.** Download the December 16, 2026 permit summaries for [Seattle (CSV)](https://civicdataforge.steellantern.com/seattle-permit-records-2026-12.csv) or [Nashville (CSV)](https://civicdataforge.steellantern.com/nashville-permit-records-2026-12.csv). Each row gives the issuing agency’s status, count, share of records and source link. These are market totals, not individual property records.

## Use boundary

These tools support research and compliance workflows. They are not consumer reports and must not be used as
the sole basis for credit, insurance, employment, housing, or other eligibility decisions. Preserve the
official source links and review the source-specific limitations documented by each Actor.

## Reliability before execution

Agents can inspect the public, receipt-bound reliability surfaces before spending compute or treating a
publisher response as usable:

- Source-level status and component reasons: <https://civicdataforge.steellantern.com/source-health.json>
- Cross-market scope, refresh target, and fail-closed rules: <https://civicdataforge.steellantern.com/reliability.json>

The China-facing route is a Simplified-Chinese integration layer over the named U.S. and India products. It
does not claim a China-native registry or bulk access to Chinese government records.

## Repository scope and license

This repository publishes discovery metadata for the hosted remote MCP endpoint and an installable stdio
gateway that dispatches the same ten tools to Apify; the data Actors still run on Apify. Gateway code,
metadata, and documentation are licensed under the included [MIT License](LICENSE). Government-source terms
and record-level use restrictions remain source-specific and are documented on the corresponding Actor pages.

The open bridge is deliberately not the CivicDataForge core. Source acquisition adapters, reconciliation
pipelines, field-presence and drift monitors, source-rights controls, evidence-graph implementation, partner
connectors, operational ledgers, and deployment configuration are maintained separately and are not licensed
under this repository's MIT license. See [SECURITY.md](SECURITY.md) for the disclosure boundary and private
evaluation route.
