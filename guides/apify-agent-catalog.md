# CivicDataForge Apify tools for agents

Choose a public Actor by the job you need to do. Open its exact Store listing, input schema, and pricing before you run it. Use a small first check.

The [machine-readable catalog](apify-agent-catalog.json) covers 16 public Actors. Its titles and links are written from Apify's own listings by `npm run sync`. Check current prices and availability before running.

## Discovery and execution

1. Connect to Apify’s public discovery MCP endpoint and call `fetch-actor-details` with the exact Actor identifier below as `actor`. Request `output.outputSchema: true` to see the result fields when the Actor declares them. Inspect the input schema and current price separately from execution.
2. If you have authorization to run it, use your own Apify connection and pass limits in `callOptions`, not the Actor input. Use `maxTotalChargeUsd` for applicable pay-per-event runs; use `maxItems` to limit billable results on pay-per-result Actors. Read live price and schema rather than inferring them from the catalog.
3. `call-actor` can return a run ID before the result is ready. Use `get-actor-run` on that same ID, then `get-dataset-items` for its returned dataset, or `get-key-value-store-record` for an output record specified by that Actor. A client timeout is not proof that no run started. Check for the original run before retrying, and do not treat an empty result or source error as a clearance.

[Apify discovery MCP endpoint](https://mcp.apify.com?tools=search-actors,fetch-actor-details) · [Apify MCP setup and tools](https://docs.apify.com/mcp) · [Machine-readable product catalog](https://github.com/steel-lantern/civicdataforge-mcp/blob/main/guides/apify-agent-catalog.json)

For a local, no-charge routing check, clone this repository and run:

```sh
node guides/apify-discover.mjs "Florida DBPR license"
```

The resolver returns the exact Actor, details-tool arguments, pricing link, and any published example. It makes no network requests and does not run an Actor. It asks for scope on ambiguous or unsupported input rather than substituting a different jurisdiction. Use the [agent quickstart](https://docs.apify.com/agents/quickstart) for authorized execution.

To include current public input-schema metadata and published pricing, use the read-only preflight:

```sh
node guides/apify-preflight.mjs "Has my Chicago restaurant had a food inspection since I last checked?"
```

It reads only Apify's public Actor and default-build metadata. It does not send the prompt or any supplied address/license number, fetch records, request a token, or create a run. Guided starts include Chicago inspection monitoring, municipal STR address evidence, Florida DBPR exact-license lookup, and the Evidence Gateway. Where the schema and event prices support it, preflight shows a public sample and a one-start/one-result cost scenario at default memory and 1 GiB. This is not a quote or permission to spend.

You can pass a CivicDataForge Store URL, example URL, exact Actor ID, slug, or a scoped natural-language request. When the input schema is reachable but the price is not published as an effective Actor record, preflight keeps the input fields and returns `PRICE_NEEDS_CONFIRMATION`. Keep the pricing check in the loop; it is not a free-run signal. If the service returns HTTP 429, respect its retry interval and don't run from stale terms.

**If you can find an Actor but can't run it:** public discovery and execution are separate. For a real run, use the caller's authorized Apify connection or [an eligible prepaid token](https://docs.apify.com/agents/payments), and get approval for the spend cap. Do not buy a token or start a run as part of discovery. For a no-key municipal check, use the [CivicDataForge agent setup](https://civicdataforge.steellantern.com/connect-agent) and select `civicdataforge_free_permit_check` where supported. Don't substitute a broad paid Gateway call for a single supported address check.

For repeat checks, see [four small monitoring workflows](four-apify-monitoring-workflows.md).

## Property, permits and contractors

| Job | Exact Actor | Start with |
| --- | --- | --- |
| Find US short-term rental hosts from official permit lists, or check an address against them | [civicdataforge/str-permit-registry](https://apify.com/civicdataforge/str-permit-registry) | One Orlando address in `address_evidence` mode, or 25 `host_leads` in one city. Keep the city source and match status. [Public example](https://apify.com/civicdataforge/str-permit-registry/examples/check-orlando-str-address-evidence) |
| List Florida vacation-rental owners and managers, or look up exact DBPR license numbers | [civicdataforge/fl-dbpr-vacation-rentals](https://apify.com/civicdataforge/fl-dbpr-vacation-rentals) | One county and 25 records, or one known CND or DWE license number. State licenses and city permits are separate. |
| Find issued building permits by trade, place, date and project value, with the contractor | [civicdataforge/building-permits-scraper](https://apify.com/civicdataforge/building-permits-scraper) | One city, one trade and the last 30 days. Cap `maxResults`. |
| Check contractor licenses by number or business name, or list licensed contractors | [civicdataforge/contractor-license-lookup](https://apify.com/civicdataforge/contractor-license-lookup) | One license number and its state. Read the answer and explanation for every line. |
| Find building and property code violations, with the owner where the city data allows it | [civicdataforge/property-violations](https://apify.com/civicdataforge/property-violations) | One city, open violations and a small `maxRows`. Keep the city's status, date and source link. |

## Company, trade and environmental records

| Job | Exact Actor | Start with |
| --- | --- | --- |
| Check companies and people against the US, UK, EU and UN sanctions lists | [civicdataforge/cross-border-restricted-party-evidence](https://apify.com/civicdataforge/cross-border-restricted-party-evidence) | One public test name. Send possible matches to a person. |
| Check people and companies against the OIG and New York Medicaid exclusion lists | [civicdataforge/leie-exclusion-screening](https://apify.com/civicdataforge/leie-exclusion-screening) | One exact public NPI, or one name with a birth date. Keep name-only matches in human review. |
| Find US facilities with EPA violations or penalties, or look up one facility | [civicdataforge/epa-echo-facility-compliance](https://apify.com/civicdataforge/epa-echo-facility-compliance) | One public FRS ID, or one state and a small `maxFacilities`. Do not report a safety verdict. |
| Ask one question about one subject and get one JSON answer with its official records | [civicdataforge/civicdataforge-evidence-gateway](https://apify.com/civicdataforge/civicdataforge-evidence-gateway) | One task and one matching subject. Check the price first. |

## Trucking and government bids

| Job | Exact Actor | Start with |
| --- | --- | --- |
| Check trucking companies by USDOT, MC number or name, or list carriers by insurance and authority events | [civicdataforge/fmcsa-carrier-authority-leads](https://apify.com/civicdataforge/fmcsa-carrier-authority-leads) | One USDOT number in `companies`, or one state and a small `maxResults`. |
| Find government contracts, bids, RFPs and grants, and follow moved deadlines | [civicdataforge/sam-gov-bids-scraper](https://apify.com/civicdataforge/sam-gov-bids-scraper) | One keyword and a small `maxResults`. Reuse the same watchlist name to see what changed. |

## Restaurants, child care and film permits

| Job | Exact Actor | Start with |
| --- | --- | --- |
| List new restaurants and failed health inspections, or compare exact restaurants over time | [civicdataforge/restaurant-inspection-scores](https://apify.com/civicdataforge/restaurant-inspection-scores) | One place, one list and a small `maxRows`. [Public example](https://apify.com/civicdataforge/restaurant-inspection-scores/examples/monitor-chicago-restaurant-inspections-by-license-id) |
| List child care centers and home daycares from the license files of 15 states | [civicdataforge/multistate-childcare-licensing](https://apify.com/civicdataforge/multistate-childcare-licensing) | One state and a small `maxRecords`. Published fields differ by state. |
| List Texas child care operations, or read the inspection history of exact operation IDs | [civicdataforge/texas-childcare-licensing](https://apify.com/civicdataforge/texas-childcare-licensing) | One city and 25 records, or one public operation ID. |
| Find New York City film and TV permits by borough, ZIP, street and date | [civicdataforge/nyc-film-permits](https://apify.com/civicdataforge/nyc-film-permits) | One borough and 25 permits. The City releases shoots about three months late. [Public example](https://apify.com/civicdataforge/nyc-film-permits/examples/export-manhattan-film-permits-for-march-2026) |
| Find West Hollywood film, TV and photo shoot permits by street, title or company | [civicdataforge/la-film-permits](https://apify.com/civicdataforge/la-film-permits) | One street or company. This is West Hollywood only, not the City of Los Angeles. |
