/** Route public Apify tools, without credentials, HTTP requests, or execution. */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const catalog = JSON.parse(readFileSync(new URL('./apify-agent-catalog.json', import.meta.url), 'utf8'));
const actors = catalog.sections.flatMap(section => section.entries);
const aliases = {
  'sam-gov-bids-scraper': ['sam.gov', 'government contracts', 'government bids', 'rfp', 'rfps', 'rfp amendments', 'solicitation amendment', 'solicitation revisions', 'bid deadline change'],
  'building-permits-scraper': ['building permit', 'construction permit', 'roofing permit', 'plumbing permit', 'nyc permit milestones', 'nyc construction permit milestones'],
  'contractor-license-lookup': ['contractor license', 'licensed contractors', 'cslb'],
  'fmcsa-carrier-authority-leads': ['fmcsa', 'usdot', 'mc number', 'motor carrier', 'trucking company', 'trucking companies', 'freight broker authority'],
  'str-permit-registry': ['orlando rental permit', 'municipal short term rental permit', 'city str permit'],
  'fl-dbpr-vacation-rentals': ['florida dbpr license', 'vacation rental license florida', 'cnd license', 'dwe license'],
  'restaurant-inspection-scores': ['restaurant inspection', 'chicago health inspection', 'restaurant health violation', 'restaurant health inspection'],
  'property-violations': ['property code violations', 'building code violation', 'code enforcement records'],
  'texas-childcare-licensing': ['texas childcare', 'texas child care', 'hhsc operation'],
  'multistate-childcare-licensing': ['multistate childcare', 'child care license delaware', 'child care inspections connecticut'],
  'leie-exclusion-screening': ['oig exclusion', 'leie screening', 'npi exclusion'],
  'cross-border-restricted-party-evidence': ['consolidated screening list', 'us trade screening', 'ita restricted party', 'sanctions list', 'sanctions screening', 'ofac'],
  'epa-echo-facility-compliance': ['epa frs', 'epa echo', 'facility enforcement'],
  'civicdataforge-evidence-gateway': ['government evidence gateway', 'government records mcp', 'civicdataforge mcp gateway'],
  'nyc-film-permits': ['nyc film permit', 'new york city filming', 'manhattan film permit'],
  'la-film-permits': ['west hollywood film permit', 'west hollywood filming'],
};
const normalize = value => String(value).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const noRun = { startsRun: false, retrievesEvidence: false, authorizesSpend: false };
const hint = (state, question) => ({ state, question, ...noRun });

export function discover(raw) {
  if (typeof raw !== 'string' || raw.length > 500 || !normalize(raw)) return hint('NEED_SCOPE', 'Specify a single job, source, and jurisdiction.');
  const q = normalize(raw);
  const has = value => {
    const phrase = normalize(value);
    const variants = [phrase];
    if (/ (?:permit|license|inspection|violation|offer|record|alert|topic)$/.test(phrase)) variants.push(phrase + 's');
    if (/ (?:permits|licenses|inspections|violations|offers|records|alerts|topics)$/.test(phrase)) variants.push(phrase.slice(0, -1));
    return variants.some(x => (' ' + q + ' ').includes(' ' + x + ' '));
  };
  const candidate = raw.trim();
  const storeUrl = candidate.match(/^https:\/\/apify\.com\/(civicdataforge\/[a-z0-9-]+)(?:\/(?:input-schema|pricing|api|examples(?:\/[a-z0-9-]+)?))?\/?(?:[?#][^\s]*)?$/i);
  if (/^https?:\/\//i.test(candidate) && !storeUrl) return hint('OUT_OF_SCOPE', 'Provide a CivicDataForge Apify Store URL or describe one supported task.');
  const lookup = storeUrl?.[1]?.toLowerCase() ?? candidate;
  const exact = actors.find(a => lookup === a.actor || lookup === a.actorId || lookup === a.actor.split('/')[1]);
  if (!exact && /^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i.test(lookup)) return hint('NEED_SCOPE', 'This is not a current exact Actor in the CivicDataForge catalog. Use its Store URL or describe the job.');
  if (!exact && ((has('los angeles') || has('citywide')) && (has('filming') || has('film permit'))) && !has('west hollywood')) {
    return hint('OUT_OF_SCOPE', 'West Hollywood is a separate jurisdiction. This catalog does not offer Los Angeles citywide film permitting.');
  }
  const chicago = has('chicago') && /\b(inspection|inspections|reinspection|reinspections)\b/.test(q);
  const food = /\b(restaurant|restaurants|food|health|kitchen)\b/.test(q);
  const orlando = has('orlando') && /\b(permit|permits)\b/.test(q) && /\b(rental|rentals|str|airbnb|vrbo|municipal|city)\b/.test(q);
  const dbpr = has('dbpr') && /\b(license|licenses|rental|rentals|status|expiry|expires|expiration|cnd|dwe)\b/.test(q);
  const byContext = new Set([
    ...(chicago && food ? ['restaurant-inspection-scores'] : []),
    ...(orlando ? ['str-permit-registry'] : []),
    ...(dbpr ? ['fl-dbpr-vacation-rentals'] : [])
  ]);
  const found = exact ? [exact] : actors.filter(a => {
    const slug = a.actor.split('/')[1];
    return byContext.has(slug) || (aliases[slug] ?? []).some(has);
  });
  if (found.length > 1) return { ...hint('NEED_SCOPE', 'Which one of these tasks or jurisdictions should be checked first?'), candidates: found.map(a => a.actor) };
  if (found.length === 0) return hint('NEED_SCOPE', 'Which publisher, identifier, and jurisdiction does the request refer to?');
  const a = found[0];
  return {
    state: 'DISCOVERY_ONLY', ...noRun, actor: a.actor, actorId: a.actorId, title: a.title,
    firstRun: a.firstRun, listing: a.apifyStorePage, pricing: a.pricingPage, example: a.example || null,
    details: { endpoint: catalog.publicDiscovery.endpoint, tool: catalog.publicDiscovery.exactDetailsTool, arguments: { actor: a.actor, output: { outputSchema: true } } },
    askingFor: ['current input schema', 'live pricing model', 'publisher and coverage'],
    permissions: 'Ask the caller before any paid run. An exact Actor identifier is not approval to run it.'
  };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  console.log(JSON.stringify(discover(process.argv.slice(2).join(' ')), null, 2));
}
