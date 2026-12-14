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
  },
  'civicdataforge-evidence-gateway': {
    input: ['task', 'subject'], optionalForRepeat: [],
    minimum: 'Select a live task and supply one matching subject object. For U.S. property evidence, submit a complete address, city, and two-letter state.',
    coverage: 'One supported evidence packet, with source links and a receipt. Not a regulatory decision; availability depends on task and source coverage.'
  }
};

const firstChecks = {
  'str-permit-registry': { event: 'apify-default-dataset-item', field: 'outputMode', value: 'address_evidence',
    sample: {outputMode:'address_evidence', addresses:['400 S Orange Ave'], cities:['orlando']},
    whenNoPaidAuthorization: 'https://civicdataforge.steellantern.com/connect-agent' },
  'fl-dbpr-vacation-rentals': { event: 'apify-default-dataset-item',
    sample: {exactLicenseIds:'CND1600060'}, whenNoPaidAuthorization: 'https://apify.com/civicdataforge/fl-dbpr-vacation-rentals/examples/check-two-florida-dbpr-license-ids' },
  'civicdataforge-evidence-gateway': { event: 'evidence-packet', field: 'task', value: 'us_property_decision',
    sample: {task:'us_property_decision', subject:{address:'400 S Orange Ave',city:'Orlando',state:'FL'}},
    whenNoPaidAuthorization: 'https://civicdataforge.steellantern.com/connect-agent' }
};

function matchesField(value, schema) {
  if (!schema || schema.isSecret || (schema.enum && !schema.enum.includes(value))) return false;
  if (schema.type === 'array') return Array.isArray(value) && value.every(item => matchesField(item, schema.items));
  if (schema.type === 'object') return value !== null && typeof value === 'object' && !Array.isArray(value) &&
    (schema.required ?? []).every(k => Object.hasOwn(value,k)) &&
    Object.entries(value).every(([key, item]) => schema.properties?.[key] ? matchesField(item, schema.properties[key]) : schema.additionalProperties !== false);
  return schema.type === 'string' && typeof value === 'string';
}

function costScenario(events, eventId, defaultMemoryMiB) {
  const start = events.find(e => e.id === 'apify-actor-start');
  const result = events.find(e => e.id === eventId);
  if (!start?.memoryMetered || events.length !== 2 || !result || !Number.isInteger(defaultMemoryMiB) || defaultMemoryMiB <= 0) return null;
  const amount = e => e.tierPriceUsd.FREE ?? e.unitPriceUsd;
  const startUnit = amount(start), resultUnit = amount(result);
  if (![startUnit, resultUnit].every(n => typeof n === 'number' && Number.isFinite(n) && n >= 0)) return null;
  const one = memory => Number((Math.max(1, Math.ceil(memory / 1024)) * startUnit + resultUnit).toFixed(6));
  return { tier: 'FREE', assumption: 'One start plus one charged result; scenario, not an invoice or spending approval.',
    defaultMemoryMiB, atDefaultMemoryUsd: one(defaultMemoryMiB), at1024MiBUsd: one(1024) };
}

export async function preflight(query, get = fetch, now = new Date()) {
  const found = discover(query);
  if (found.state !== 'DISCOVERY_ONLY') return found;
  const slug = found.actor.split('/')[1];
  const base = 'https://api.apify.com/v2/acts/' + found.actor.replace('/', '~');
  const read = async (url, part) => {
    const response = await get(url, { method: 'GET', redirect: 'error', signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw Object.assign(new Error('Metadata request failed'), { part, httpStatus: response.status });
    return (await response.json()).data;
  };
  try {
    const [actor, build] = await Promise.all([read(base,'actor'), read(base + '/builds/default','default-build')]);
    if (actor.id !== found.actorId || actor.name !== slug || actor.username !== 'civicdataforge' || actor.isPublic !== true || actor.isDeprecated === true) throw Object.assign(new Error('Actor identity or visibility differs'),{part:'identity'});
    const schema = typeof build.inputSchema === 'string' ? JSON.parse(build.inputSchema) : build.inputSchema;
    if (!build.id || !schema?.properties || typeof schema.properties !== 'object' || Array.isArray(schema.properties)) throw Object.assign(new Error('Default build schema missing'),{part:'default-build-schema'});
    const current = (actor.pricingInfos ?? []).filter(p => Date.parse(p.startedAt) <= +now && (!p.endedAt || Date.parse(p.endedAt) > +now))
      .sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt))[0];
    const events = Object.entries(current?.pricingPerEvent?.actorChargeEvents ?? {}).map(([id, e]) => ({
      id, memoryMetered: id === 'apify-actor-start' && /one event per GB/i.test(e.eventDescription ?? ''),
      unitPriceUsd: e.eventPriceUsd ?? null, tierPriceUsd: Object.fromEntries(
        Object.entries(e.eventTieredPricingUsd ?? {}).map(([tier, x]) => [tier, x.tieredEventPriceUsd])
      )
    }));
    const workflow = workflows[slug];
    const keys = Object.keys(schema.properties).filter(key => !schema.properties[key]?.isSecret);
    const inputFields = keys.map(name=>{
      const field = schema.properties[name];
      const itemEnums = field.items?.enum;
      return {name, type:field.type ?? null, required:(schema.required ?? []).includes(name),
        description:typeof field.description==='string' ? field.description.slice(0,500) : null,
        ...(Array.isArray(field.enum) ? {enum:field.enum} : {}),
        ...(Array.isArray(itemEnums) ? {itemEnums} : {})};
    });
    const intended = [...(workflow?.input ?? []), ...(workflow?.optionalForRepeat ?? [])];
    const eligible = slug !== 'restaurant-inspection-scores' || /\bchicago\b/i.test(query);
    const workflowMatch = Boolean(eligible && workflow && intended.every(key => keys.includes(key)));
    const check = firstChecks[slug];
    const sampleAllowed = workflowMatch && check && Object.entries(check.sample).every(([k,v]) => matchesField(v,schema.properties[k])) &&
      (schema.required ?? []).every(k => Object.hasOwn(check.sample,k)) &&
      (!check.field || schema.properties[check.field]?.enum?.includes(check.value));
    return {
      ...found, state: current?.pricingModel ? 'PREFLIGHT_ONLY' : 'PRICE_NEEDS_CONFIRMATION', observedAt: now.toISOString(), defaultBuild: build.id,
      schemaRequiredFields: (schema.required ?? []).filter(key => keys.includes(key)),
      inputFields, hasRequiredSecretInput: (schema.required ?? []).some(key=>schema.properties[key]?.isSecret === true),
      workflowInputFields: workflowMatch ? intended : [],
      minimumUsefulInput: workflowMatch ? workflow.minimum : found.firstRun,
      coverage: workflowMatch ? workflow.coverage : 'Inspect the current publisher scope and input instructions before use.',
      firstCheck: sampleAllowed ? { publicIllustrativeInput: check.sample, replaceWithAuthorizedInput: true,
        whenNoPaidAuthorization: check.whenNoPaidAuthorization,
        costScenario: current?.pricingModel === 'PAY_PER_EVENT' ? costScenario(events, check.event, actor.defaultRunOptions?.memoryMbytes) : null } : null,
      resultHandoff: {schemaTool:found.details, afterRun:'Use the returned run ID to check the same run. Read its dataset or key-value result after success. Empty is not an all-clear; check source coverage and status. Do not start a replacement solely because the client timed out.'},
      executionPath: { tokenRequired: true, limitedPermissions: actor.actorPermissionLevel === 'LIMITED_PERMISSIONS',
        prepaidTerms: 'https://docs.apify.com/agents/payments', paidRunTool: 'call-actor',
        beforeRun: 'Use the caller’s authorized connection and get their spend cap. Pass limits in callOptions; set memory only if the selected route supports it.' },
      liveInputSchema: found.listing + '/input-schema',
      publicPrice: { state:current?.pricingModel ? 'PUBLISHED_SCHEDULE' : 'NO_EFFECTIVE_PUBLISHER_PRICE_RECORD',
        model: current?.pricingModel ?? null, effectiveAt: current?.startedAt ?? null, source: found.pricing,
        pricePerUnitUsd: current?.pricePerUnitUsd ?? null, events, notACostQuote: true,
        next: current?.pricingModel ? 'Confirm tier, memory and the caller’s spending cap.' : 'Open the live pricing page and confirm the applicable platform usage before authorizing. A missing record does not mean free.' },
      executionConsent: 'No run was started. Review current tiers, coverage and input, then ask the caller for permission and a cap.'
    };
  } catch (error) {
    return { ...found, state: 'METADATA_UNAVAILABLE',
      failure: {part:error.part ?? 'transport-or-response', httpStatus:error.httpStatus ?? null},
      next: error.httpStatus === 429 ? 'Apify is rate limiting metadata. Respect its retry interval; do not start a run from stale metadata.' :
        'Open the listing schema and pricing directly. Do not use cached rates or run automatically.' };
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  console.log(JSON.stringify(await preflight(process.argv.slice(2).join(' ')), null, 2));
}
