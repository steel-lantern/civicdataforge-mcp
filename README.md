# CivicDataForge — Official Public-Records Data for AI Agents

**See sample results before you run anything:** the **[CivicDataForge site](https://civicdataforge.steellantern.com/#records)** has a page for each product with real rows and its price. When a run finishes, the connector returns the rows plus `reportUrl` and `csvUrl`, the addresses of the run's `REPORT.html` page and `LEADS-READY.csv` file in your own Apify storage.

**Version 1.6.0 has 16 tools.** They are [listed below](#current-tools). New: trucking companies, contractor licenses, building permits, SAM.gov bids, and film permits in New York City and West Hollywood. Products that are no longer sold are gone. [What changed](CHANGELOG.md)

**Start with a free permit check.** Search the issuing agency's published list for one public address and keep the source link with your result. [Run the hosted MCP example](agents.md) · [Agent discovery index](llms.txt).

Developer guides: [discover tools before billing](https://github.com/steel-lantern/civicdataforge-mcp/blob/main/guides/discovery-before-billing.md).

List new restaurants and failed inspections, or compare exact restaurant locations over time. [Restaurant inspection monitoring on Apify](guides/restaurant-inspection-monitoring.md)

Find a live data Actor by task and copy its exact identifier. [Apify tool catalog for agents](guides/apify-agent-catalog.md) · [JSON catalog](guides/apify-agent-catalog.json)

**For operators:** [find a first-run Apify workflow by the job you need done](guides/apify-workflows-by-job.md): property and permits, company checks, trucking and government bids, restaurants, child care and film.

Start with the right records: [Florida license vs. city permit, and how to report a missing record](guides/public-records-no-match.md).

n8n: install our community node, `n8n-nodes-civicdataforge-rental-permits` (Settings → Community nodes), to list coverage, check addresses, read rule changes and prepare orders · [node guide](https://github.com/steel-lantern/n8n-nodes-civicdataforge-permits#readme). No install: [download the free-quote workflow file](guides/n8n/civicdataforge-free-quote.workflow.json) and choose Import from File · [setup and result guide](guides/n8n/README.md). Validate one public property request before a separate purchase; no credentials, evidence retrieval or automatic purchase in this bounded client.

**Start with one request:** [try the no-charge input and purchase-option check](https://civicdataforge.steellantern.com/connect-agent?utm_source=github&utm_medium=developer&utm_campaign=first_request_20260925#try-request), or [copy the cURL walkthrough](guides/first-request.md). This validates request syntax and current purchase options; it does not retrieve evidence, establish record coverage, or initiate payment.

[![AllMCPs Verified](https://allmcps.com/api/badge/civicdataforge-government-evidence)](https://allmcps.com/mcp/civicdataforge-government-evidence?verify=6641b3ab-b25c-4414-a18a-8dfc47acf45e)

CivicDataForge gives MCP-compatible agents structured access to official government records through a stable
credential-safe MCP relay backed by Apify. The connector in this repository has one evidence gateway and 15 focused
tools for property and permits, contractors, sanctions and exclusion checks, trucking, government bids, restaurants,
child care and film permits.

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
- Every other tool: the price is on its Apify Store listing.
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
Its 16 tools and their input forms are available during discovery without a credential. Calls require the installing user's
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

CivicDataForge 为支持 MCP 的智能体提供结构化政府公开记录。本仓库的网关包含一个统一证据路由器与十八个聚焦工具，覆盖
房产与建筑许可、承包商执照、企业与制裁名单核查、货运公司、政府招标、餐厅、托育和影视拍摄许可。每条结果都应保留官方来源链接、覆盖范围与对应
Actor 的数据限制；这些数据用于研究和合规辅助，不替代主管机关的最终认定。

当前可用的远程 Streamable HTTP 接入地址为：

```text
https://civicdataforge.steellantern.com/mcp
```

公开的 `initialize` 与 `tools/list` 无需凭证。首次使用可先访问 [免费请求检查](https://civicdataforge.steellantern.com/connect-agent#try-request)，它不检索记录，也不发起付款。
托管证据网关使用已激活的 CivicDataForge 密钥，通过 `Authorization: Bearer YOUR_CIVICDATAFORGE_KEY` 传递。
如选择直接运行 Apify Actor，则使用调用方自己的 `X-Apify-Token: YOUR_APIFY_TOKEN`。同一请求不要同时发送两类密钥。
CivicDataForge 不在仓库、npm 包或返回结果中嵌入发布者 Token。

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

该 GitHub 安装方式和上方 Apify 托管网关均为当前可用路径。十九个工具的名称和用途见下方英文表格，
包括短租许可、建筑许可、承包商执照、货运公司、制裁名单、印度与挪威企业等。

挪威企业数据适用 NLOD 2.0，可在遵守署名、变更说明及其他许可条件下商业再利用；但若记录含个人数据，
购买方仍须针对自己的处理目的审查隐私义务与合法依据。该 Actor 不返回个人独资经营者的联系方式，
且不输出 KYC、采购、制裁或资格裁决。

这些工具不是消费者报告，不得作为信贷、保险、就业、住房或其他资格决定的唯一依据。
使用者应核对原始政府记录，并遵守每个数据源的适用条款和限制。

## Current tools

Each tool runs the Apify product of the same name, for example `civicdataforge/str-permit-registry`. The input forms in `schemas/` are copied from the live products by `npm run sync`.

| Tool | What it returns | Good for |
|---|---|---|
| `civicdataforge-evidence-gateway` | One JSON answer with its official records for one question: a U.S. rental permit, a U.S. restricted-party name, or an EPA facility | Agents that need one tool and one answer |
| `str-permit-registry` | Short-term rental hosts from official permit lists, permit records, or address checks across 161 US jurisdictions. Florida county records are state licenses, not municipal approvals | Property services, portfolio checks, permit research |
| `fl-dbpr-vacation-rentals` | Florida state vacation-rental licenses with owners and managers, or exact license numbers | Florida property services and license checks |
| `property-violations` | Code violations in 11 US cities, with owner and mailing address in six of them | Property research and repair services |
| `building-permits-scraper` | Issued building permits with contractor, project value, trade and address | Suppliers, trades and construction sales |
| `contractor-license-lookup` | An answer for each license number or business name, or lists of licensed contractors in 14 states and New York City | Contractor onboarding, insurance and supply |
| `leie-exclusion-screening` | Results against the federal OIG exclusion list and the New York Medicaid list | Healthcare compliance, with a person reviewing each match |
| `restaurant-inspection-scores` | New restaurants, failed inspections, every restaurant, or full inspection records in 13 US places | Restaurant suppliers and facility research |
| `multistate-childcare-licensing` | Child care centers and home daycares from the license files of 15 states | Child care suppliers and research |
| `texas-childcare-licensing` | Texas child care operations with contacts, or the inspection history of exact operation IDs | Texas child care suppliers and research |
| `fmcsa-carrier-authority-leads` | An answer for each USDOT number, MC number or name, or lists of carriers and brokers by insurance and authority events | Checking a carrier before booking it, insurance and fleet services |
| `epa-echo-facility-compliance` | EPA ECHO facilities with published violations, penalties and inspections | Facility research. It never gives a safety verdict |
| `cross-border-restricted-party-evidence` | Results against the US, UK, EU and UN sanctions lists with score, reason and link | Trade compliance, with a person reviewing each match |
| `sam-gov-bids-scraper` | Federal, state and local bids, grants and awards with contacts and moved deadlines | Government contractors and proposal teams |
| `nyc-film-permits` | New York City film, TV and photo shoot permits by borough, ZIP, street and date | Production and location research |
| `la-film-permits` | West Hollywood film permits by street, title or company. Not the City of Los Angeles | Production and location research |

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

## Repository scope and license

This repository publishes discovery metadata for the hosted remote MCP endpoint and an installable stdio
gateway that dispatches 16 tools to Apify; the data Actors still run on Apify. Gateway code,
metadata, and documentation are licensed under the included [MIT License](LICENSE). Government-source terms
and record-level use restrictions remain source-specific and are documented on the corresponding Actor pages.

The open bridge is deliberately not the CivicDataForge core. Source acquisition adapters, reconciliation
pipelines, field-presence and drift monitors, source-rights controls, evidence-graph implementation, partner
connectors, operational ledgers, and deployment configuration are maintained separately and are not licensed
under this repository's MIT license. See [SECURITY.md](SECURITY.md) for the disclosure boundary and private
evaluation route.
