/** First-run planning only: no tokens, write methods, fetches of prompts, or Actor runs. */
import { pathToFileURL } from 'node:url';
import { discover } from './apify-discover.mjs';

const workflows = {
  'restaurant-inspection-scores': {
    input: ['portfolio'], optionalForRepeat: ['previousSnapshot', 'previousSnapshotReceiptHash'],
    minimum: 'One exact Chicago establishment license ID. For a repeat comparison, add the prior complete Apify snapshot and its receipt hash.',
    coverage: 'City-published inspections for the selected Chicago establishment; incomplete source coverage is not a change or clean bill of health.'
  },
  'str-permit-registry': {
    input: ['outputMode', 'addresses', 'cities'], optionalForRepeat: [],
    minimum: 'One complete street address and issuing city; use address-evidence mode, not a market summary.',
    coverage: 'Municipal records only; supported city boundaries and query scope apply. Not a Florida state license or a permit decision.'
  },
  'fl-dbpr-vacation-rentals': {
    input: ['exactLicenseIds'], optionalForRepeat: ['trackLicenseChanges', 'paidBaselineProof'],
    minimum: 'One exact Florida DBPR CND or DWE license number. A change comparison also needs qualifying prior exact-export evidence; inspect the current Actor instructions.',
    coverage: 'Dated Florida DBPR district extracts. Not municipal permits or proof of current legal operating eligibility.'
  }
};

export async function preflight(query, get = fetch, now = new Date()) {
  const found = discover(query);
  if (found.state !== 'DISCOVERY_ONLY') return found;
  const slug = found.actor.split('/')[1];
  const base = 'https://api.apify.com/v2/acts/' + found.actor.replace('/', '~');
  const read = async (url) => {
    const response = await get(url, { method: 'GET', redirect: 'error', signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('Metadata HTTP ' + response.status);
    return (await response.json()).data;
  };
  try {
    const [actor, build] = await Promise.all([read(base), read(base + '/builds/default')]);
    if (actor.id !== found.actorId || actor.name !== slug || actor.username !== 'civicdataforge' || actor.isPublic !== true) throw new Error('Actor identity or visibility differs');
    const schema = typeof build.inputSchema === 'string' ? JSON.parse(build.inputSchema) : build.inputSchema;
    if (!build.id || !schema?.properties || typeof schema.properties !== 'object') throw new Error('Default build schema missing');
    const current = (actor.pricingInfos ?? []).filter(p => Date.parse(p.startedAt) <= +now)
      .sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt))[0];
    if (!current?.pricingModel) throw new Error('No currently effective public price record');
    const events = Object.entries(current.pricingPerEvent?.actorChargeEvents ?? {}).map(([id, e]) => ({
      id, unitPriceUsd: e.eventPriceUsd ?? null, tierPriceUsd: Object.fromEntries(
        Object.entries(e.eventTieredPricingUsd ?? {}).map(([tier, x]) => [tier, x.tieredEventPriceUsd])
      )
    }));
    const workflow = workflows[slug];
    const keys = Object.keys(schema.properties).filter(key => !schema.properties[key]?.isSecret);
    const intended = [...(workflow?.input ?? []), ...(workflow?.optionalForRepeat ?? [])];
    const eligible = slug !== 'restaurant-inspection-scores' || /\bchicago\b/i.test(query);
    const workflowMatch = Boolean(eligible && workflow && intended.every(key => keys.includes(key)));
    return {
      ...found, state: 'PREFLIGHT_ONLY', observedAt: now.toISOString(), defaultBuild: build.id,
      schemaRequiredFields: (schema.required ?? []).filter(key => keys.includes(key)),
      workflowInputFields: workflowMatch ? intended : [],
      minimumUsefulInput: workflowMatch ? workflow.minimum : null,
      coverage: workflowMatch ? workflow.coverage : 'Inspect the current publisher scope and input instructions before use.',
      liveInputSchema: found.listing + '/input-schema',
      publicPrice: { model: current.pricingModel, effectiveAt: current.startedAt, source: found.pricing,
        pricePerUnitUsd: current.pricePerUnitUsd ?? null, events, notACostQuote: true },
      executionConsent: 'No run was started. Review current tiers, coverage and input, then ask the caller for permission and a cap.'
    };
  } catch {
    return { ...found, state: 'METADATA_UNAVAILABLE',
      next: 'Open the listing schema and pricing directly. Do not use cached rates or run automatically.' };
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  console.log(JSON.stringify(await preflight(process.argv.slice(2).join(' ')), null, 2));
}
