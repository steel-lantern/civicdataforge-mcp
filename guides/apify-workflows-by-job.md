# Find an Apify workflow by the job you need done

The fastest first run starts with a narrow question: one address, one known identifier, one source, or two comparable observations. Pick the job below. Each link leads to the relevant CivicDataForge Actor or a configured Apify example. Inspect the inputs and pricing before starting a run.

## Three different jobs, three different starting points

| What you have | Start here | What to take away |
| --- | --- | --- |
| A street address and its issuing city | For a no-key municipal check in a supported city, use [CivicDataForge's free permit check](https://civicdataforge.steellantern.com/connect-agent). For the paid Apify path use the [Orlando address example](https://apify.com/civicdataforge/str-permit-registry/examples/check-orlando-str-address-evidence) in **Address evidence** mode at 1 GiB. | Keep the source, scope and match status. For a Free-tier Apify start plus one result, the 1 GiB example is **$0.053** versus **$0.203** at the Actor's 4 GiB default, based on the published event schedule. Check current memory, rates and spending cap. For record lists, use the specialist registry, not the multi-source Gateway. |
| Florida DBPR CND or DWE license numbers | [Check two exact state license IDs](https://apify.com/civicdataforge/fl-dbpr-vacation-rentals/examples/check-two-florida-dbpr-license-ids). | Save the district link, dates, and license number. A later status or expiry comparison requires a qualifying prior exact-list export. This state result does not answer the city permit question or establish individual-unit coverage. |
| An application or agent that needs an evidence packet | [Government Evidence Gateway](https://apify.com/civicdataforge/civicdataforge-evidence-gateway). Pick one supported source workflow and read its live schema before sending a request. | On Apify Free at the default 1 GB, one charged packet plus one start is **$0.11 in Actor charges** ($0.10 + $0.01). The per-1,000 banner is not a minimum order. Recheck the active event prices, account tier and memory before automating. |

## Property and local operations

| If you need to… | Start here and keep this evidence |
| --- | --- |
| Check what a city publishes for a rental address | [Municipal STR address example](https://apify.com/civicdataforge/str-permit-registry/examples/check-orlando-str-address-evidence). Use a full street address in the actual issuing jurisdiction. Keep the city source and coverage; a bounded miss is not a verdict. |
| See whether a Florida state rental license changed | [Florida DBPR exact license example](https://apify.com/civicdataforge/fl-dbpr-vacation-rentals/examples/check-two-florida-dbpr-license-ids). Start with a CND or DWE identifier. Compare to eligible prior evidence; keep the extract date and district link. |
| Inspect a property’s published code-violation records | [Property Violations](https://apify.com/civicdataforge/property-violations). Choose a supported city and one address or narrow query; use the record ID, date and status. Do not infer financial distress. |
| Find published permit milestones in a construction territory | [Watch Brooklyn plumbing permits](https://apify.com/civicdataforge/permit-milestone-leads/examples/watch-brooklyn-plumbing-permits). Start with a Brooklyn trade or borough filter and a named watchlist. Keep the published sequence and source, not an assumption about project readiness. |
| Check the same restaurant on two dates | [Chicago inspection monitoring example](https://apify.com/civicdataforge/restaurant-inspection-scores/examples/monitor-chicago-restaurant-inspections-by-license-id). Use the establishment’s license ID. Save the complete snapshot and receipt before comparing a later run. |

## Registry and compliance research

| If you need to… | Start here and keep this evidence |
| --- | --- |
| Trace a Texas childcare operation’s published history | [Texas HHSC lookup](https://apify.com/civicdataforge/texas-childcare-licensing). Start with one operation ID and separate cited findings, corrective action and source gaps. |
| Compare child care licenses across different states | [Multi-state licensing](https://apify.com/civicdataforge/multistate-childcare-licensing). Start with one covered state. Don't equate one state's inspection counts with another state's missing detail. |
| Check an exclusion-list match | [OIG LEIE lookup](https://apify.com/civicdataforge/leie-exclusion-screening). Start with one valid NPI; name-only matches belong in review, not an eligibility decision. |
| Confirm a supplier record by Indian company CIN | [Exact CIN example](https://apify.com/civicdataforge/india-company-registry/examples/verify-india-company-by-cin). Keep GLEIF corroboration separate from MCA master data, which needs a caller-provided key. |
| Check a Norwegian organization number against its registry | [One-entity Norway example](https://apify.com/civicdataforge/norway-company-evidence/examples/look-up-norway-company-by-organisation-number). Keep the official link and receipt; an entity match doesn't approve the supplier. |
| Screen a potential party against the U.S. trade list | [Consolidated Screening List evidence](https://apify.com/civicdataforge/cross-border-restricted-party-evidence). Keep the publisher, exact/fuzzy match status and human disposition. Not a clearance decision. |
| Find inspection or enforcement evidence for an EPA facility | [EPA ECHO lookup](https://apify.com/civicdataforge/epa-echo-facility-compliance). Start with an FRS ID, retain dates and scope, and don't report an environmental safety verdict. |
| Route a source-linked record to a reviewer | [Evidence Review Workflow](https://apify.com/civicdataforge/evidence-review-workflow). Feed in one authorized evidence receipt and keep the reviewer’s disposition separate from the record. |
| Select the correct government source from an API or agent | [Evidence Gateway](https://apify.com/civicdataforge/civicdataforge-evidence-gateway). Read the supported workflow, live schema and pricing; stop rather than expanding an unsupported request. |

## Media, sources and publishing

| If you need to… | Start here and keep this evidence |
| --- | --- |
| Find NYC filming dates and requested parking | [Manhattan permit example](https://apify.com/civicdataforge/nyc-film-permits/examples/export-manhattan-film-permits-for-march-2026). Use a borough and dates. The March example is historical; a permit isn't a current traffic closure notice. |
| Search permits for film production in West Hollywood | [West Hollywood film permits](https://apify.com/civicdataforge/la-film-permits). Use a bounded date range and keep the agency origin. This is not Los Angeles citywide. |
| Look up reported songwriter and publisher shares | [Three-record MLC example](https://apify.com/civicdataforge/music-publishing-splits/examples/find-songwriter-ownership-by-song-title). If two works share a title, match the ISWC before interpreting the registry fields. |
| Check whether a DEV article is publicly visible | [DEV publication evidence](https://apify.com/civicdataforge/devto-publication-evidence). Use one URL or public article ID. No account access, private drafts or publishing. |
| Locate satellite imagery by region and observation dates | [NASA HLS and Sentinel metadata](https://apify.com/civicdataforge/earth-observation-evidence). Start with a small bounding box; keep scene identifiers and rights info. It returns metadata, not an image interpretation. |
| Record the age and source of a published civic feed | [Civic telemetry](https://apify.com/civicdataforge/civic-telemetry-spine). Pick one feed and check its observation time separately from the time we fetched it. Not an emergency alert service. |
| Audit links in AI answers you already captured | [Audit a broken citation](https://apify.com/civicdataforge/ai-citation-qa/examples/audit-one-broken-ai-citation). Give it a small set of answers and an approved domain; distinguish broken from unverifiable. |

## Commerce, hiring data and bid operations

| If you need to… | Start here and keep this evidence |
| --- | --- |
| Check if imported job listings still match the employer’s board | [Job Feed Cleanup](https://apify.com/civicdataforge/job-feed-cleanup). Start with authorized items from Greenhouse, Lever or Ashby; distinguish expired, duplicate and unknown. |
| See if an ad and its landing page still make the same offer | [Ad-to-Offer Tracker](https://apify.com/civicdataforge/ad-to-offer-tracker). Supply two authorized observations and retain what changed. An inaccessible page isn't proof an offer ended. |
| Compare actual sale prices for equipment | [Used Equipment Sold Comps](https://apify.com/civicdataforge/used-equipment-sold-comps). Keep completed transactions on a comparable currency and price basis, and check sample size. |
| Notice changes in defects for a particular Amazon variant | [Amazon Review Defect Alerts](https://apify.com/civicdataforge/amazon-review-defect-alerts). Compare authorized review exports for the same child ASIN and compatible time windows. |
| Track price and stock without comparing different packs or locations | [Retail Price and Stock Watch](https://apify.com/civicdataforge/retail-price-stock-watch). Match barcode, pack, postal area and fulfillment conditions first. |
| Compare changes in a public B2B ad watchlist | [Watch three competitor ads](https://apify.com/civicdataforge/linkedin-ad-change-watch/examples/watch-three-competitor-linkedin-ads). Reuse the same watchlist and scope; a missing ad isn't evidence it stopped running. |
| Find what changed in an RFP amendment | [Compare a sample deadline amendment](https://apify.com/civicdataforge/rfp-amendment-alerts/examples/compare-an-rfp-deadline-amendment). Provide the two official revisions and keep the old and new deadlines with their source pages. |
| See whether a mobile release introduced a new review trend | [Mobile Release Incident Feed](https://apify.com/civicdataforge/mobile-release-incident-feed). Start with your own versioned review exports, compare equal days after each release, and review the evidence before filing anything. |
| Track a commercial lease listing without confusing it with a different suite | [Commercial Lease Change Watch](https://apify.com/civicdataforge/commercial-lease-change-watch). Compare two authorized snapshots for the same suites; keep rent units and terms comparable before interpreting the difference. |

If you're building an integration, use the [agent catalog](apify-agent-catalog.md) to inspect current schemas and published pricing. For small, concrete examples of the newer watchlists, see [four monitoring and QA workflows](four-apify-monitoring-workflows.md). These tools are metered per their Apify listings; opening a guide does not authorize a run.
