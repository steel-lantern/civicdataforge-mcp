# CivicDataForge Apify tools for agents

Choose a public Actor by the job you need to do. Open its exact Store listing, input schema, and pricing before you run it. Use the published examples for a small first check.

The [machine-readable catalog](apify-agent-catalog.json) covers 30 public Actors. Check current prices and availability before running.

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

## Monitoring and quality checks

[Four first-run workflows](four-apify-monitoring-workflows.md)

| Job | Exact Actor | Start with |
| --- | --- | --- |
| Show what changed in competitors' public LinkedIn ads | [civicdataforge/linkedin-ad-change-watch](https://apify.com/civicdataforge/linkedin-ad-change-watch) | Run a three-ad saved watch, then reuse the same search and watchlist on your next run. [Watch three competitor ads](https://apify.com/civicdataforge/linkedin-ad-change-watch/examples/watch-three-competitor-linkedin-ads). |
| Compare authoritative solicitation revisions and deadline changes | [civicdataforge/rfp-amendment-alerts](https://apify.com/civicdataforge/rfp-amendment-alerts) | Compare two official revisions of the same solicitation and retain the changed wording and page references. [Compare a sample deadline amendment](https://apify.com/civicdataforge/rfp-amendment-alerts/examples/compare-an-rfp-deadline-amendment). |
| Watch published NYC construction permit milestones | [civicdataforge/permit-milestone-leads](https://apify.com/civicdataforge/permit-milestone-leads) | Start with one borough and a work type. Preserve the NYC Open Data source link and coverage flags. [Watch Brooklyn plumbing permits](https://apify.com/civicdataforge/permit-milestone-leads/examples/watch-brooklyn-plumbing-permits). |
| Audit links cited by captured AI answers | [civicdataforge/ai-citation-qa](https://apify.com/civicdataforge/ai-citation-qa) | Send a small set of captured answers and an allowed domain. Review broken URLs, redirects and missing coverage. [Audit a broken citation](https://apify.com/civicdataforge/ai-citation-qa/examples/audit-one-broken-ai-citation). |

Also available: [iOS & Android App Review Alerts by Release](https://apify.com/civicdataforge/mobile-release-incident-feed) for authorized versioned review exports, and [Commercial Lease Listings & Asking Rent Tracker](https://apify.com/civicdataforge/commercial-lease-change-watch) for comparable snapshots of the same suites.

## Property, licensing, and credentialing

| Job | Exact Actor | Start with |
| --- | --- | --- |
| Check a U.S. short-term rental address against official municipal permit records | [civicdataforge/str-permit-registry](https://apify.com/civicdataforge/str-permit-registry) | Start with Orlando address evidence. Retain the city source, match status, and coverage. [Public example](https://apify.com/civicdataforge/str-permit-registry/examples/check-orlando-str-address-evidence) · [Markdown](https://apify.com/civicdataforge/str-permit-registry/examples/check-orlando-str-address-evidence.md) |
| Look up Florida DBPR vacation rental license records | [civicdataforge/fl-dbpr-vacation-rentals](https://apify.com/civicdataforge/fl-dbpr-vacation-rentals) | Start with two known license identifiers. State license and municipal permit checks are separate. [Public example](https://apify.com/civicdataforge/fl-dbpr-vacation-rentals/examples/check-two-florida-dbpr-license-ids) |
| Look up restaurant health inspections or compare Chicago snapshots by exact license ID | [civicdataforge/restaurant-inspection-scores](https://apify.com/civicdataforge/restaurant-inspection-scores) | Start with one Chicago license. Keep the completed snapshot and the source coverage for later comparison. [Public example](https://apify.com/civicdataforge/restaurant-inspection-scores/examples/monitor-chicago-restaurant-inspections-by-license-id) · [Markdown](https://apify.com/civicdataforge/restaurant-inspection-scores/examples/monitor-chicago-restaurant-inspections-by-license-id.md) |
| Find published municipal building or property code violation records | [civicdataforge/property-violations](https://apify.com/civicdataforge/property-violations) | Start with one supported city and a bounded query. Report the publisher status and date. |
| Look up official Texas childcare licensing and inspection records by operation ID | [civicdataforge/texas-childcare-licensing](https://apify.com/civicdataforge/texas-childcare-licensing) | Use one public operation ID and retain coverage limits and published inspection dates. |
| Look up published childcare licensing in New York, New Jersey, Colorado, Connecticut or Delaware | [civicdataforge/multistate-childcare-licensing](https://apify.com/civicdataforge/multistate-childcare-licensing) | Use one state and a bounded city query. Coverage and reported fields differ by state. |
| Retrieve OIG exclusion screening evidence by NPI or name | [civicdataforge/leie-exclusion-screening](https://apify.com/civicdataforge/leie-exclusion-screening) | Use an exact public NPI for a bounded lookup. Keep name-only candidates in human review. |

## Company, trade and environmental evidence

| Job | Exact Actor | Start with |
| --- | --- | --- |
| Look up an Indian CIN and its exact GLEIF LEI | [civicdataforge/india-company-registry](https://apify.com/civicdataforge/india-company-registry) | Try the published GLEIF-only example. MCA records require the caller’s separate government data key. [Public example](https://apify.com/civicdataforge/india-company-registry/examples/verify-india-company-by-cin) |
| Find Norwegian company registry evidence by organization number | [civicdataforge/norway-company-evidence](https://apify.com/civicdataforge/norway-company-evidence) | Use one public organization number and retain the registry source. [Public example](https://apify.com/civicdataforge/norway-company-evidence/examples/look-up-norway-company-by-organisation-number) |
| Retrieve candidate matches from the U.S. Consolidated Screening List | [civicdataforge/cross-border-restricted-party-evidence](https://apify.com/civicdataforge/cross-border-restricted-party-evidence) | Run one public test name and inspect the source list and matching evidence. Refer unresolved identities to a reviewer. |
| Look up source-linked EPA ECHO facility evidence by FRS ID | [civicdataforge/epa-echo-facility-compliance](https://apify.com/civicdataforge/epa-echo-facility-compliance) | Use one public facility ID and keep the publisher’s time range and coverage. |
| Turn a source-linked government record receipt into a human review case | [civicdataforge/evidence-review-workflow](https://apify.com/civicdataforge/evidence-review-workflow) | Start with one authorized evidence receipt and a caller-owned review decision. |
| Route a bounded government records question to the CivicDataForge evidence gateway | [civicdataforge/civicdataforge-evidence-gateway](https://apify.com/civicdataforge/civicdataforge-evidence-gateway) | Choose one supported task and inspect the source and scope before any paid execution. |

## Media, geospatial and publishing

| Job | Exact Actor | Start with |
| --- | --- | --- |
| Export NYC filming permits by date and borough | [civicdataforge/nyc-film-permits](https://apify.com/civicdataforge/nyc-film-permits) | Try the 10-row Manhattan March 2026 example and inspect the city’s scheduled activity. [Public example](https://apify.com/civicdataforge/nyc-film-permits/examples/export-manhattan-film-permits-for-march-2026) · [Markdown](https://apify.com/civicdataforge/nyc-film-permits/examples/export-manhattan-film-permits-for-march-2026.md) |
| Look up published West Hollywood film permits by date | [civicdataforge/la-film-permits](https://apify.com/civicdataforge/la-film-permits) | Use a bounded date range for the West Hollywood publisher. |
| Find songwriter and publisher information reported by The MLC | [civicdataforge/music-publishing-splits](https://apify.com/civicdataforge/music-publishing-splits) | Start with a public song title or ISWC and keep the publisher’s stated coverage. [Public example](https://apify.com/civicdataforge/music-publishing-splits/examples/find-songwriter-ownership-by-song-title) |
| Check the public publication state of a DEV article | [civicdataforge/devto-publication-evidence](https://apify.com/civicdataforge/devto-publication-evidence) | Use one article URL and retain the observed endpoint fields and status. |
| Find NASA HLS and Copernicus Sentinel scene identifiers and footprints for an area and date window | [civicdataforge/earth-observation-evidence](https://apify.com/civicdataforge/earth-observation-evidence) | Use a small bounding box and date range and inspect source scene metadata. |
| Retrieve timestamped official U.S. weather, earthquake or water feeds, or India public safety alerts | [civicdataforge/civic-telemetry-spine](https://apify.com/civicdataforge/civic-telemetry-spine) | Select one publisher and record its timestamp and freshness. |

## Feed and commerce operations

| Job | Exact Actor | Start with |
| --- | --- | --- |
| Check imported Greenhouse, Lever or Ashby job listings and flag duplicates or uncertainty | [civicdataforge/job-feed-cleanup](https://apify.com/civicdataforge/job-feed-cleanup) | Start with a small authorized feed sample that includes duplicate or uncertain entries. |
| Compare the offer on landing pages referenced by supplied ad records | [civicdataforge/ad-to-offer-tracker](https://apify.com/civicdataforge/ad-to-offer-tracker) | Use two authorized observations for the same landing page and keep inaccessible destinations in review. |
| Build a price range from qualifying completed vehicle or equipment sales | [civicdataforge/used-equipment-sold-comps](https://apify.com/civicdataforge/used-equipment-sold-comps) | Start with a supported completed-sale source and inspect sample size and exclusions. |
| Flag change in reported product defect topics for an exact variant in authorized review exports | [civicdataforge/amazon-review-defect-alerts](https://apify.com/civicdataforge/amazon-review-defect-alerts) | Start with a clearly labeled review export and verify exact-variant scope and minimum sample conditions. |
| Compare matching retail SKUs, packs and delivery conditions across price and stock observations | [civicdataforge/retail-price-stock-watch](https://apify.com/civicdataforge/retail-price-stock-watch) | Compare like barcode, pack, postcode and fulfillment and inspect any coverage gaps before acting. |
