# Four small Apify workflows for monitoring and QA

Start with an exact Actor and a small input. Each workflow below links to the live tool and describes what to keep in the handoff.

## What changed in a competitor's LinkedIn ads?

Use CivicDataForge's [LinkedIn Ad Change Watch](https://apify.com/civicdataforge/linkedin-ad-change-watch) for weekly B2B paid-media reviews. Search the public Ad Library or select an authorized ad dataset. Reuse the same watchlist name and search to compare runs automatically. [Open the example](https://apify.com/civicdataforge/linkedin-ad-change-watch/examples/watch-three-competitor-linkedin-ads).

```json
{"keyword":"hubspot","watchlist":"weekly-competitor-review","maxAds":3,"mode":"watch"}
```

The first run establishes the baseline. Later runs return newly observed ads and measured changes. Keep the old and new copy, CTA or destination, the source ad link, and the observation time. A missing ad in the search window gives no evidence about whether it stopped. The list price observed at release was $1.80 per 1,000 delivered rows. Unchanged repeats produce no billed rows.

The saved starter caps Actor event charges at $0.01 per run. An illustrative change from a controlled replay is ad copy moving from “Try a 7-day trial” to “Try a 30-day trial,” with the CTA changing from “Start trial” to “Try 30 days.”

## What did this RFP amendment change?

Use [RFP Amendment Alerts](https://apify.com/civicdataforge/rfp-amendment-alerts) to compare two authoritative revisions of the same bid. Start with the official notice and one amended attachment. Use the same attachment key in both revisions and submit the published deadlines as timezone-qualified timestamps. Send the proposal lead the old and new deadlines, wording, and source page. The Actor compares supplied revisions. The release list price was $0.02 per report. [Open the example](https://apify.com/civicdataforge/rfp-amendment-alerts/examples/compare-an-rfp-deadline-amendment).

## Which NYC permit milestones appeared in our territory?

Use [Permit Milestone Leads](https://apify.com/civicdataforge/permit-milestone-leads) with a named watchlist and a borough or trade filter. Start with Brooklyn and Plumbing. Keep the issue date, permit sequence, observed status, and [NYC Open Data record source](https://data.cityofnewyork.us/d/rbx6-tga4). Check the output coverage before using it as a territory report. The release list price was $2 per 1,000 rows. [Open the example](https://apify.com/civicdataforge/permit-milestone-leads/examples/watch-brooklyn-plumbing-permits).

## Which links in captured AI answers need attention?

Use [AI Citation QA](https://apify.com/civicdataforge/ai-citation-qa) with a few captured answers and an approved domain. Keep provider, prompt group, URL, status, and the inspection evidence. Distinguish a confirmed broken URL from an unverifiable one. Use it with existing answer collection workflows. The release list price was $3 per 1,000 prompt-group audit rows. [Open the example](https://apify.com/civicdataforge/ai-citation-qa/examples/audit-one-broken-ai-citation).

## Agent setup

Use [Apify's read-only discovery endpoint](https://mcp.apify.com?tools=fetch-actor-details) and call `fetch-actor-details` with the exact identifier. Refresh the live schema and price. Use the caller's authorized Apify account to run a bounded request only after confirming the scope and budget.

```sh
node guides/apify-discover.mjs "Find LinkedIn competitor ads"
```

Start from the [machine-readable catalog](apify-agent-catalog.json) for all four Actor identifiers and pricing links.
