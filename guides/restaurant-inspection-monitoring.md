# Export and monitor official restaurant inspections

Use CivicDataForge’s Restaurant Health Inspection & Violation Lookup to export official inspection records across seven supported U.S. jurisdictions. Use the city and business-name filters for discovery, then use an exact publisher-issued establishment ID to compare a location’s inspections over time. [Open the Actor](https://apify.com/civicdataforge/restaurant-inspection-scores)

The Actor price is **$2 per 1,000 verified dataset records** across Apify tiers, plus a startup event of $0.00005 per GB of run memory with a one-event minimum. A publisher may report separate violation rows for a single inspection. The Pricing tab carries the current event terms. [Check live pricing](https://apify.com/civicdataforge/restaurant-inspection-scores/pricing)

## Export five Chicago records

Open the Chicago example, set the maximum to five, and run it. Review each inspection date, result, publisher ID, and source reference. Keep the original local label in exports used by other teams. [Chicago example](https://apify.com/civicdataforge/restaurant-inspection-scores/examples/get-latest-chicago-restaurant-inspections) · [City of Chicago data](https://data.cityofchicago.org/Health-Human-Services/Food-Inspections/4ijn-s7e5)

```json
{
  "cities": ["chicago"],
  "maxRecordsPerCity": 5
}
```

## Compare inspections for an exact location

Open the prefilled Chicago starter to run one public establishment license. For another location, enter the ID supplied by its health department as a string and keep your internal reference separate. [Run the Chicago starter](https://apify.com/civicdataforge/restaurant-inspection-scores/examples/monitor-chicago-restaurant-inspections-by-license-id) · [Starter Markdown for agents](https://apify.com/civicdataforge/restaurant-inspection-scores/examples/monitor-chicago-restaurant-inspections-by-license-id.md) · [Chicago publisher records for license 3109212](https://data.cityofchicago.org/resource/4ijn-s7e5.json?license_=3109212&%24select=inspection_id%2Cinspection_date%2Cresults)

```json
{
  "portfolio": [
    {
      "reference": "chicago-demo",
      "jurisdictionId": "chicago",
      "businessId": "3109212"
    }
  ],
  "maxRowsPerSite": 10
}
```

1. Run the exact-location input. Open the run’s key-value store and inspect `PORTFOLIO-DELIVERY-RECEIPT`. Save the accepted `PORTFOLIO-SNAPSHOT` and its receipt hash privately when the query is complete.
2. On the next run, pass that saved snapshot as `previousSnapshot` and its expected hash as `previousSnapshotReceiptHash`. Keep the same location identifiers.
3. Read `PORTFOLIO-COMPARISON` for inspections that appeared, changed, or were absent from a complete recheck. Use the result with its source and coverage. A capped, unavailable, or identity-conflicted query retains the earlier accepted baseline.

Start with one location and expand to up to 25 exact establishments per request. Store the snapshots and downstream acknowledgements in your own system. Use the publisher’s current record for decisions about a facility, and interpret grades within that publisher’s inspection system. [Actor input and output documentation](https://apify.com/civicdataforge/restaurant-inspection-scores)
