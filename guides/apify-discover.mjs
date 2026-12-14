/** Route public Apify tools, without credentials, HTTP requests, or execution. */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const catalog = JSON.parse(readFileSync(new URL('./apify-agent-catalog.json', import.meta.url), 'utf8'));
const actors = catalog.sections.flatMap(section => section.entries);
const aliases = {
  'linkedin-ad-change-watch': ['linkedin ad change watch', 'linkedin ad changes', 'linkedin competitor ads', 'linkedin ad library', 'competitor linkedin ads'],
  'rfp-amendment-alerts': ['rfp amendment', 'rfp amendments', 'solicitation amendment', 'solicitation revisions', 'bid deadline change'],
  'permit-milestone-leads': ['nyc construction permit', 'nyc building permits', 'brooklyn plumbing permit', 'nyc permit milestones', 'nyc construction permit milestones'],
  'ai-citation-qa': ['ai citation qa', 'ai citation audit', 'audit ai citations', 'broken ai citations', 'llm citation links'],
  'str-permit-registry': ['orlando rental permit', 'municipal short term rental permit', 'city str permit'],
  'fl-dbpr-vacation-rentals': ['florida dbpr license', 'vacation rental license florida', 'cnd license', 'dwe license'],
  'restaurant-inspection-scores': ['restaurant inspection', 'chicago health inspection', 'restaurant health violation', 'restaurant health inspection'],
  'property-violations': ['property code violations', 'building code violation', 'code enforcement records'],
  'texas-childcare-licensing': ['texas childcare', 'texas child care', 'hhsc operation'],
  'multistate-childcare-licensing': ['multistate childcare', 'child care license delaware', 'child care inspections connecticut'],
  'leie-exclusion-screening': ['oig exclusion', 'leie screening', 'npi exclusion'],
  'india-company-registry': ['indian company cin', 'india company cin', 'gleif lei', 'mca company'],
  'norway-company-evidence': ['norwegian company', 'norway organisation number', 'norway organization number'],
  'cross-border-restricted-party-evidence': ['consolidated screening list', 'us trade screening', 'ita restricted party'],
  'epa-echo-facility-compliance': ['epa frs', 'epa echo', 'facility enforcement'],
  'evidence-review-workflow': ['evidence review queue', 'government records case review'],
  'civicdataforge-evidence-gateway': ['government evidence gateway', 'government records mcp', 'civicdataforge mcp gateway'],
  'nyc-film-permits': ['nyc film permit', 'new york city filming', 'manhattan film permit'],
  'la-film-permits': ['west hollywood film permit', 'west hollywood filming'],
  'music-publishing-splits': ['songwriter share', 'music publisher split', 'mlc song', 'iswc lookup'],
  'devto-publication-evidence': ['dev.to publication status', 'dev article publication', 'dev article status'],
  'earth-observation-evidence': ['nasa hls', 'copernicus sentinel', 'satellite scene metadata'],
  'civic-telemetry-spine': ['us earthquake feed', 'us water feed', 'india sachet', 'public safety alerts india'],
  'job-feed-cleanup': ['greenhouse job feed', 'lever job feed', 'ashby job feed', 'job feed deduplication'],
  'ad-to-offer-tracker': ['ad landing page offer', 'ad to offer', 'offer change from ad'],
  'used-equipment-sold-comps': ['used equipment sold comps', 'equipment sold price', 'completed equipment sales'],
  'amazon-review-defect-alerts': ['amazon review defect', 'child asin review', 'amazon defect topic'],
  'retail-price-stock-watch': ['retail price and stock', 'barcode stock', 'compare retail offers'],
  'mobile-release-incident-feed': ['mobile release incident feed', 'reviews after a mobile app release', 'mobile app release reviews', 'app release review changes'],
  'commercial-lease-change-watch': ['commercial lease change watch', 'commercial lease availability and rent changes', 'commercial suite lease changes', 'compare commercial lease listings']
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
