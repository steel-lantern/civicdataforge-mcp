# Four small Apify workflows for repeat checks

Start with an exact Actor and a small input. Each input below uses fields from the live form. Check the price on the listing and set a spending limit before you run or schedule one.

## Which building permits are new in our territory?

Use [Building Permits Scraper](https://apify.com/civicdataforge/building-permits-scraper) with one city and one trade. `onlyNewSince` is the name of your list: run it again with the same name and you only get, and pay for, permits it has not given you before.

```json
{"cities": ["austin"], "trades": ["Roofing"], "onlyNewSince": "austin-roofing", "maxResults": 25}
```

Keep the issue date, permit number, status and source page. A permit shows that work was approved, not that the job is still open to bids.

## Which government bids are new or changed?

Use [SAM.gov Bids Scraper](https://apify.com/civicdataforge/sam-gov-bids-scraper) with one keyword and a named watchlist. With `onlyNew`, a later run returns only what the watchlist has not given you before, or what changed since. Moved deadlines are shown in their own columns.

```json
{"keyword": "janitorial", "source": "contracts", "watchlist": "weekly-janitorial", "onlyNew": true, "maxResults": 25}
```

Open the official notice before you act on a deadline.

## Whose contractor insurance ends soon?

Use [Contractor License Lookup](https://apify.com/civicdataforge/contractor-license-lookup) with the boards that publish an insurance end date. A watchlist name with `onlyNewLeads` leaves out the licenses you already received.

```json
{"jurisdictions": ["wa_li", "or_ccb"], "coverageEndsWithinDays": 30, "watchlist": "insurance-ends", "onlyNewLeads": true, "maxResults": 25}
```

The end date is the one in the board's record. A contractor may already have renewed.

## Are the carriers we use still licensed and insured?

Use [FMCSA Carrier Lookup](https://apify.com/civicdataforge/fmcsa-carrier-authority-leads) and paste the companies you work with, one per line: USDOT numbers, MC numbers or names. You get an answer for every line.

```json
{"companies": "USDOT 264184\nMC133655"}
```

Confirm a problem in FMCSA's own systems before you drop or pay a carrier.

## Agent setup

Use [Apify's read-only discovery endpoint](https://mcp.apify.com?tools=fetch-actor-details) and call `fetch-actor-details` with the exact identifier. Refresh the live schema and price. Use the caller's authorized Apify account to run a bounded request only after confirming the scope and budget.

```sh
node guides/apify-discover.mjs "Find roofing permits in Austin"
```

Start from the [machine-readable catalog](apify-agent-catalog.json) for all Actor identifiers and pricing links.
