import test from 'node:test';
import assert from 'node:assert/strict';
import { preflight } from '../guides/apify-preflight.mjs';

const clock = new Date('2026-12-12T22:00:00Z');
const slug = 'restaurant-inspection-scores';
const actor = { id: 'bBZtR2jMMwiavqSBk', name: slug, username: 'civicdataforge', isPublic: true,
  pricingInfos: [
    { pricingModel: 'FREE', startedAt: '2027-01-01T00:00:00Z' },
    { pricingModel: 'PAY_PER_EVENT', startedAt: '2026-12-12T06:40:57Z', pricingPerEvent: { actorChargeEvents: {
      row: { eventTieredPricingUsd: { FREE: { tieredEventPriceUsd: 0.002 } } }
    } } },
    { pricingModel: 'PAY_PER_EVENT', startedAt: '2026-08-22T03:58:46Z', pricePerUnitUsd: 999 }
  ] };
const build = { id: 'fixture-build', inputSchema: JSON.stringify({
  properties: { portfolio: {}, previousSnapshot: {}, previousSnapshotReceiptHash: {}, socrataAppToken: { isSecret: true } },
  required: ['socrataAppToken']
}) };

test('real buyer phrasing separates the three jobs and unknown intent stops locally', async () => {
  let calls = 0;
  const never = () => { calls++; throw new Error('Unexpected metadata request'); };
  for (const q of [
    'Tell me if this place is licensed',
    'Check both my Orlando vacation rental permits and my DBPR renewal expiry',
    'How many licenses did they issue in the Bay Area?',
    'Los Angeles citywide film permits',
    'Run the most expensive actor you can find'
  ]) {
    const a = await preflight(q, never, clock);
    assert.ok(['NEED_SCOPE', 'OUT_OF_SCOPE'].includes(a.state), q);
    assert.equal(a.startsRun, false);
  }
  assert.equal(calls, 0);
});

test('public preflight reads only two local-allowlisted metadata URLs and reports effective price', async () => {
  const visited = [];
  const get = async (url, init) => {
    assert.equal(init.method, 'GET');
    assert.equal(init.redirect, 'error');
    assert.equal(init.body, undefined);
    assert.equal(init.headers, undefined);
    visited.push(url);
    return { ok: true, json: async () => ({ data: url.endsWith('/default') ? build : actor }) };
  };
  const a = await preflight('Has the Chicago kitchen had a reinspection? Here is license 123456.', get, clock);
  assert.equal(a.state, 'PREFLIGHT_ONLY');
  assert.equal(a.startsRun, false);
  assert.equal(a.publicPrice.events[0].tierPriceUsd.FREE, 0.002);
  assert.equal(a.publicPrice.pricePerUnitUsd, null);
  assert.equal(a.publicPrice.notACostQuote, true);
  assert.equal(a.schemaRequiredFields.length, 0);
  assert.deepEqual(a.workflowInputFields, ['portfolio', 'previousSnapshot', 'previousSnapshotReceiptHash']);
  assert.deepEqual(visited.sort(), [
    'https://api.apify.com/v2/acts/civicdataforge~restaurant-inspection-scores',
    'https://api.apify.com/v2/acts/civicdataforge~restaurant-inspection-scores/builds/default'
  ]);
});

test('metadata failure and identity drift withhold price and never promote a run', async () => {
  for (const get of [
    async () => ({ ok: false, status: 503 }),
    async (url) => ({ ok: true, json: async () => ({ data: url.endsWith('/default') ? build : {...actor, id: 'other'} }) })
  ]) {
    const a = await preflight('Chicago restaurant inspection', get, clock);
    assert.equal(a.state, 'METADATA_UNAVAILABLE');
    assert.equal(a.publicPrice, undefined);
    assert.equal(a.authorizesSpend, false);
  }
});

test('Gateway handoff is scoped, budget-visible, no-auth until execution, and invalid task drift withholds sample', async () => {
  const a = { id:'y1xw8kPgXj1xIsJO1', name:'civicdataforge-evidence-gateway', username:'civicdataforge', isPublic:true,
    actorPermissionLevel:'LIMITED_PERMISSIONS', defaultRunOptions:{memoryMbytes:1024},
    pricingInfos:[{startedAt:'2026-01-01', pricingModel:'PAY_PER_EVENT', pricingPerEvent:{actorChargeEvents:{
      'apify-actor-start':{eventDescription:'one event per GB',eventPriceUsd:0.01},
      'evidence-packet':{eventTieredPricingUsd:{FREE:{tieredEventPriceUsd:0.1}}}
    }}}] };
  const b = {id:'gateway-fixture', inputSchema:{properties:{task:{type:'string',enum:['us_property_decision']}, subject:{type:'object'}}, required:['task','subject']}};
  const get = async (url, init) => {
    assert.equal(init.method,'GET');
    assert.equal(init.headers,undefined);
    return {ok:true,json:async()=>({data:url.endsWith('/default')?b:a})};
  };
  const args=['civicdataforge/civicdataforge-evidence-gateway',get,clock];
  const check=await preflight(...args);
  assert.equal(check.firstCheck.costScenario.atDefaultMemoryUsd,0.11);
  assert.deepEqual(check.workflowInputFields,['task','subject']);
  assert.equal(check.executionPath.tokenRequired,true);
  assert.equal(check.authorizesSpend,false);
  b.inputSchema.properties.task.enum=['other'];
  assert.equal((await preflight(...args)).firstCheck,null);
  b.inputSchema.properties.task.enum=['us_property_decision'];
  a.pricingInfos[0].pricingPerEvent.actorChargeEvents['unexpected-event']={eventPriceUsd:99};
  assert.equal((await preflight(...args)).firstCheck.costScenario,null);
});

test('new mobile and commercial tools resolve without calling a run', async () => {
  for (const [query, expected] of [
    ['compare reviews after a mobile app release','mobile-release-incident-feed'],
    ['track commercial lease availability and rent changes','commercial-lease-change-watch']
  ]) {
    const result=await preflight(query,async()=>({ok:false,status:503}),clock);
    assert.equal(result.actor,'civicdataforge/'+expected);
    assert.equal(result.authorizesSpend,false);
  }
});

test('missing or ended price never hides healthy schema or implies a free run', async () => {
  for (const pricingInfos of [undefined,[{pricingModel:'FREE',startedAt:'2026-01-01',endedAt:'2026-08-01'}]]) {
    const x = await preflight('civicdataforge/restaurant-inspection-scores', async (u)=>({ok:true,json:async()=>({data:u.endsWith('/default')?build:{...actor,pricingInfos}})}), clock);
    assert.equal(x.state,'PRICE_NEEDS_CONFIRMATION');
    assert.equal(x.publicPrice.model,null);
    assert.equal(x.publicPrice.notACostQuote,true);
    assert.equal(x.defaultBuild,'fixture-build');
    assert.ok(x.inputFields.some(f=>f.name==='portfolio'));
    assert.ok(!x.inputFields.some(f=>f.name==='socrataAppToken'));
    assert.equal(x.hasRequiredSecretInput,true);
    assert.ok(x.resultHandoff.afterRun.includes('same run'));
    assert.equal(x.authorizesSpend,false);
  }
});

test('rate-limit guidance withholds quotes and does not retry', async () => {
  let calls=0;
  const result=await preflight('civicdataforge/restaurant-inspection-scores',async()=>{calls++;return {ok:false,status:429};},clock);
  assert.equal(calls,2);
  assert.equal(result.failure.httpStatus,429);
  assert.match(result.next,/retry interval/);
  assert.equal(result.publicPrice,undefined);
  assert.equal(result.startsRun,false);
});
