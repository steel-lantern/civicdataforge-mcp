# Verify a record by ID before treating a name as a match

Two situations where the same technique helps: researching a song’s reported publisher shares, and checking the registered entity behind a supplier name. Start with a name if you must. Confirm the stable identifier before you carry the result into another system.

## Music publishing: a song title is a search term, not an identifier

1. Start with a title in [CivicDataForge’s three-result MLC example](https://apify.com/civicdataforge/music-publishing-splits/examples/find-songwriter-ownership-by-song-title?utm_source=github&utm_medium=guide&utm_campaign=music_registry).
2. Keep distinct works separate. Compare the ISWC where listed, reported writers, publisher interests, and the registry's identifiers before deciding which result corresponds to the work.
3. Record what the registry reports and when you checked it. A title match, a blank share, or an absent record does not establish ownership, clearance, or public-domain status.

## Norway supplier onboarding: use the organization number on the paperwork

1. Open [CivicDataForge’s one-entity Norway registry example](https://apify.com/civicdataforge/norway-company-evidence/examples/look-up-norway-company-by-organisation-number?utm_source=github&utm_medium=guide&utm_campaign=norway_supplier).
2. Check the nine-digit organization number against the official Brønnøysund register response. Keep the returned entity information, source link, observation time and receipt together.
3. If the number is absent or the available name differs from the paperwork, send it to review. A registry match is not a supplier eligibility or payment-approval decision.

Both examples let you inspect the setup before running a metered Actor. Get the current [music pricing](https://apify.com/civicdataforge/music-publishing-splits/pricing) or [Norway pricing](https://apify.com/civicdataforge/norway-company-evidence/pricing) and set your cap before running. For an AI agent, start with [read-only Actor discovery](apify-agent-catalog.md). A discovery response is not authorization to start a run.
