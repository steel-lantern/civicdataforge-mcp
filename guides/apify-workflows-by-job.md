# Find an Apify workflow by the job you need done

The fastest first run starts with a narrow question: one address, one known identifier, one place, or one trade. Pick the job below. Each link leads to the matching CivicDataForge Actor or a configured Apify example. Read the inputs and the price before starting a run.

## Three different jobs, three different starting points

| What you have | Start here | What to take away |
| --- | --- | --- |
| A street address and its issuing city | For a no-key municipal check in a supported city, use [CivicDataForge's free permit check](https://civicdataforge.steellantern.com/connect-agent). For the paid Apify path use the [Orlando address example](https://apify.com/civicdataforge/str-permit-registry/examples/check-orlando-str-address-evidence) in **Address evidence** mode. | Keep the source, scope and match status. Check current rates and set a spending limit. |
| Florida DBPR CND or DWE license numbers | [Florida DBPR lookup](https://apify.com/civicdataforge/fl-dbpr-vacation-rentals), with the numbers in **License numbers**. | Save the dates and license number. This state result does not answer the city permit question. |
| An application or agent that needs one answer with its records | [Government Evidence Gateway](https://apify.com/civicdataforge/civicdataforge-evidence-gateway). Pick one supported question and read its live schema before sending a request. | On Apify Free at the default 1 GB, one charged packet plus one start is **$0.11** ($0.10 + $0.01) at the price shown on December 24, 2026. Recheck the price before automating. |

## Property, permits and contractors

| If you need to… | Start here and keep this evidence |
| --- | --- |
| Check what a city publishes for a rental address | [Municipal STR address example](https://apify.com/civicdataforge/str-permit-registry/examples/check-orlando-str-address-evidence). Use a full street address in the actual issuing jurisdiction. A miss is not a verdict. |
| Reach owners and managers of short-term rentals | [Airbnb host leads](https://apify.com/civicdataforge/str-permit-registry), in **Host leads** mode. Start with one city and 25 rows. |
| Find Florida vacation-rental owners or new licenses | [Florida DBPR licenses](https://apify.com/civicdataforge/fl-dbpr-vacation-rentals). Start with one county. |
| Find new building permits with the contractor's contact | [Building permits](https://apify.com/civicdataforge/building-permits-scraper). Start with one city and one trade. A permit is not proof that a job is still open to bids. |
| Check a contractor's license, insurance or bond | [Contractor license lookup](https://apify.com/civicdataforge/contractor-license-lookup). Paste the number or business name and pick the state. |
| See a property's published code violations | [Property violations](https://apify.com/civicdataforge/property-violations). Choose one supported city; use the record ID, date and status. Do not infer financial distress. |

## Company and compliance checks

| If you need to… | Start here and keep this evidence |
| --- | --- |
| Check a name against sanctions lists | [US, UK, EU and UN lists](https://apify.com/civicdataforge/cross-border-restricted-party-evidence). Keep the list, score, reason and the reviewer's decision. No match is not a clearance. |
| Check a healthcare exclusion list | [OIG and New York Medicaid lists](https://apify.com/civicdataforge/leie-exclusion-screening). Start with one valid NPI; name-only matches belong in review. |
| Find EPA violations or penalties | [EPA ECHO lookup](https://apify.com/civicdataforge/epa-echo-facility-compliance). Start with an FRS ID or one state. Don't report an environmental safety verdict. |

## Trucking and government bids

| If you need to… | Start here and keep this evidence |
| --- | --- |
| Check a trucking company before you book it | [FMCSA carrier lookup](https://apify.com/civicdataforge/fmcsa-carrier-authority-leads). Paste a USDOT number, MC number or name. |
| Find carriers whose insurance was cancelled or renews soon | [FMCSA carrier lists](https://apify.com/civicdataforge/fmcsa-carrier-authority-leads). Pick the list and one state. |
| Find government contracts and follow moved deadlines | [SAM.gov bids](https://apify.com/civicdataforge/sam-gov-bids-scraper). Reuse the same watchlist name. Open the official notice before acting. |

## Restaurants, child care and film

| If you need to… | Start here and keep this evidence |
| --- | --- |
| Find new restaurants or failed inspections | [Restaurant lists](https://apify.com/civicdataforge/restaurant-inspection-scores). Pick one place and one list. |
| Check the same restaurant on two dates | [Chicago inspection monitoring example](https://apify.com/civicdataforge/restaurant-inspection-scores/examples/monitor-chicago-restaurant-inspections-by-license-id). Save the complete snapshot and receipt before comparing a later run. |
| Find child care centers in several states | [Multi-state child care](https://apify.com/civicdataforge/multistate-childcare-licensing). Start with one state. Published fields differ by state. |
| Read a Texas child care operation's history | [Texas child care](https://apify.com/civicdataforge/texas-childcare-licensing). Start with one operation ID. |
| Find NYC filming dates and requested parking | [Manhattan permit example](https://apify.com/civicdataforge/nyc-film-permits/examples/export-manhattan-film-permits-for-march-2026). The example is historical; a permit isn't a current traffic closure notice. |
| Find film permits in West Hollywood | [West Hollywood film permits](https://apify.com/civicdataforge/la-film-permits). This is not Los Angeles citywide. |

If you're building an integration, use the [agent catalog](apify-agent-catalog.md) to inspect current schemas and published pricing. For repeat checks, see [four small monitoring workflows](four-apify-monitoring-workflows.md). These tools are metered per their Apify listings; opening a guide does not authorize a run.
