# A missing public record is not a no

If you manage properties in Florida, a state vacation-rental license and a municipal permit answer different questions. Looking in the wrong dataset and finding no row does not establish that a property lacks either one. The same distinction matters any time an agent turns a source lookup into a decision.

| State | What happened | What the caller can say |
| --- | --- | --- |
| `EVIDENCE_FOUND` | An in-scope record matched the requested identifier. | Report the published fields and link to the source. |
| `NO_PUBLISHED_MATCH` | The available, in-scope source answered an exact query with no match. | No match in this source and scope at the time checked. |
| `REVIEW_REQUIRED` | A possible match exists, but identity is unresolved. | Report a candidate for review, not a confirmed match. |
| `SOURCE_UNAVAILABLE` | The source could not be checked. | Report the failure, not a negative lookup. |
| `SCOPE_INCOMPLETE` | The source, jurisdiction, identifier or date range was insufficient. | Ask for the missing scope or narrow the answer. |

Check scope and source health before using the row count. Include tests for a timeout returning no usable rows, a wrong jurisdiction, a near name match, an exact hit and an exact miss.

For repeat checks, keep the source URL, extract date, observed time, jurisdiction and stable identifier together. When the same source and scope have two valid observations, compare published status or expiry. Do not advance the baseline on a timeout or scope change. Checking an older extract today doesn't make it today's extract.

## Start with the question you actually need answered

- **Florida state license:** [Florida DBPR lookup](https://apify.com/civicdataforge/fl-dbpr-vacation-rentals) and [exact CND/DWE example](https://apify.com/civicdataforge/fl-dbpr-vacation-rentals/examples/check-two-florida-dbpr-license-ids). A qualifying prior exact export can support a change check; read current pricing and eligibility on the listing.
- **City permit:** [U.S. municipal short-term rental lookup](https://apify.com/civicdataforge/str-permit-registry) and [Orlando address example](https://apify.com/civicdataforge/str-permit-registry/examples/check-orlando-str-address-evidence). Not every jurisdiction or record type is covered.
- **AI agent:** use the [discovery guide](apify-agent-catalog.md) to choose the exact Actor and inspect pricing and inputs before authorizing any run. Keep the source and evidence state in the final answer.

These are CivicDataForge products, not official determinations. The five-state pattern works just as well when you query the public source yourself.
