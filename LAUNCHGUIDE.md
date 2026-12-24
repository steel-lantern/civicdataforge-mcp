# CivicDataForge Government Evidence

## Tagline
Official public records for AI agents, with a source link in every row.

## Description
CivicDataForge gives MCP-compatible agents structured access to official public records through a credential-safe remote relay and installable stdio gateway. The connector has 16 tools for property and permits, contractors, sanctions and exclusion checks, trucking, government bids, restaurants, child care and film permits. Results preserve source links, evidence boundaries, and receipt metadata rather than turning public records into unsupported eligibility or legal conclusions.

The hosted MCP endpoint supports public `initialize` and `tools/list` discovery. Tool execution uses the caller's own Apify account and API token; CivicDataForge does not embed a publisher token in this repository, the gateway, or returned evidence.

## Setup Requirements
- `X-Apify-Token` (required for hosted tool calls): Send a raw caller-owned Apify API token in this HTTP header. Create an Apify account and obtain a token at https://console.apify.com/account/integrations.
- `APIFY_TOKEN` (required for the local stdio gateway): Set the same caller-owned Apify token in the process environment before running `npm start`.
- Node.js 22 or newer (local stdio gateway only).

Public tool discovery does not require a token. Actor execution may consume Apify usage according to the selected Actor's Store pricing and limits.

## Category
Data & Analytics

## Features
- 16 focused MCP tools backed by official public-record sources
- Public, credential-free MCP initialization and tool discovery
- Credential-safe execution with the caller's own Apify token
- Receipt-bound evidence packets with source links and bounded uncertainty
- Short-term-rental permit evidence across supported U.S. jurisdictions
- Florida lodging-license and municipal property-violation research
- HHS-OIG healthcare exclusion candidate research
- Restaurant inspection and childcare licensing evidence
- EPA ECHO facility identity, inspection, compliance, and enforcement evidence
- Building permits and contractor license checks
- Trucking company checks and lists from FMCSA records
- Sanctions screening against US, UK, EU and UN lists
- Government bids from SAM.gov and state and local sources
- One tool for a U.S. rental permit, a sanctions name or an EPA facility
- Explicit research-only boundaries for regulated and eligibility-sensitive uses

## Getting Started
- "List the CivicDataForge tools and tell me which one handles an Orlando STR permit check."
- "Use `str-permit-registry` to research official permit evidence for this supported property address."
- "Use `leie-exclusion-screening` to find review candidates for this provider name without making an identity or eligibility determination."
- "Use `epa-echo-facility-compliance` to retrieve bounded official facility evidence while keeping any safety conclusion UNKNOWN."
- Tool: `civicdataforge-evidence-gateway` — Routes a supported identifier or intake task to the appropriate minimized evidence workflow.
- Tool: `str-permit-registry` — Returns supported U.S. STR permit and license evidence.
- Tool: `fl-dbpr-vacation-rentals` — Returns Florida DBPR lodging-license evidence.
- Tool: `property-violations` — Returns supported municipal code and building-violation evidence.
- Tool: `leie-exclusion-screening` — Checks the OIG and New York Medicaid exclusion lists without deciding identity.
- Tool: `restaurant-inspection-scores` — Returns supported official restaurant inspection evidence.
- Tool: `multistate-childcare-licensing` — Returns licensing, inspection, and deficiency evidence across supported states.
- Tool: `texas-childcare-licensing` — Returns Texas childcare operation and inspection evidence.
- Tool: `epa-echo-facility-compliance` — Returns bounded EPA ECHO facility evidence.
- Tool: `building-permits-scraper` — Returns issued building permits with contractor, value, trade and address.
- Tool: `contractor-license-lookup` — Checks contractor licenses by number or name, or lists licensed contractors.
- Tool: `fmcsa-carrier-authority-leads` — Checks trucking companies by USDOT, MC number or name, or lists carriers.
- Tool: `cross-border-restricted-party-evidence` — Checks names against US, UK, EU and UN sanctions lists for human review.
- Tool: `sam-gov-bids-scraper` — Returns government bids, contracts, grants and awards.
- Tool: `nyc-film-permits` — Returns New York City film and TV permits.
- Tool: `la-film-permits` — Returns West Hollywood film permits.

Hosted endpoint:

```text
https://civicdataforge.steellantern.com/mcp
```

Local stdio gateway:

```bash
npm ci
APIFY_TOKEN=YOUR_APIFY_TOKEN npm start
```

## Tags
government-data, public-records, compliance-research, mcp, ai-agents, apify, property-data, building-permits, contractors, short-term-rentals, trucking, sanctions, government-contracts, healthcare, inspections, childcare, environmental-data, company-data, film-permits

## Documentation URL
https://github.com/steel-lantern/civicdataforge-mcp#readme

## Health Check URL
https://civicdataforge.steellantern.com/source-health.json
