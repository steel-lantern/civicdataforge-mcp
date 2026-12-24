# Changelog

## 1.6.0

- Added six tools: `fmcsa-carrier-authority-leads` (trucking companies), `contractor-license-lookup`, `building-permits-scraper`, `sam-gov-bids-scraper`, `nyc-film-permits` and `la-film-permits`.
- Removed three tools whose products are no longer sold: `bulk-email-verifier-deliverability`, `commercial-lease-change-watch` and `mobile-release-incident-feed`.
- Removed `india-company-registry`, `norway-company-evidence` and `used-equipment-sold-comps` from this connector. They are still sold on Apify, for example through `https://mcp.apify.com/?tools=civicdataforge/india-company-registry`.
- The other 10 tools keep their names. Their input forms now match the live products. Older arguments are still passed on unchanged.
- One script, `npm run sync`, writes the input forms, titles and catalog from the public Apify listings.
- The tests now fail when a listed product is not public, or when a form here differs from the live one.
- Guides and catalogs list only products you can open today.
