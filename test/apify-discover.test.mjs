import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { discover } from '../guides/apify-discover.mjs';

const catalog = JSON.parse(readFileSync(new URL('../guides/apify-agent-catalog.json', import.meta.url), 'utf8'));

test('each catalog Actor and its exact ID resolve without an execution route', () => {
  const actors = catalog.sections.flatMap(section => section.entries);
  assert.equal(actors.length, catalog.actorCount);
  assert.equal(new Set(actors.map(actor => actor.actor)).size, actors.length);
  for (const a of actors) {
    for (const key of [a.actor, a.actorId, a.actor.split('/')[1], a.apifyStorePage, a.pricingPage, ...(a.example?[a.example]:[])]) {
      const answer = discover(key);
      assert.equal(answer.actor, a.actor);
      assert.equal(answer.details.arguments.actor, a.actor);
      assert.equal(answer.details.arguments.output.outputSchema, true);
      assert.equal(answer.listing, 'https://apify.com/' + a.actor);
      assert.equal(answer.startsRun, false);
      assert.equal(answer.retrievesEvidence, false);
      assert.equal(answer.authorizesSpend, false);
      assert.equal(answer.state, 'DISCOVERY_ONLY');
    }
  }
});

test('rejects unrelated publisher URLs, misleading domains, and unknown exact references', () => {
  assert.equal(discover('https://apify.com.example.org/civicdataforge/nyc-film-permits').state, 'OUT_OF_SCOPE');
  assert.equal(discover('https://apify.com/someone/nyc-film-permits').state, 'OUT_OF_SCOPE');
  assert.equal(discover('other/nyc-film-permits').state, 'NEED_SCOPE');
  assert.equal(discover('civicdataforge/actor-that-does-not-exist').authorizesSpend, false);
});

test('separates the Florida state license from Orlando city permit', () => {
  assert.equal(discover('Look up a Florida DBPR license').actor, 'civicdataforge/fl-dbpr-vacation-rentals');
  assert.equal(discover('Orlando rental permit').actor, 'civicdataforge/str-permit-registry');
  assert.equal(discover('Orlando rental permit and Florida DBPR license').state, 'NEED_SCOPE');
});

test('reduces false matches and refuses to broaden West Hollywood', () => {
  assert.equal(discover('Los Angeles citywide film permit records').state, 'OUT_OF_SCOPE');
  assert.equal(discover('Los Angeles citywide film permits').state, 'OUT_OF_SCOPE');
  assert.equal(discover('West Hollywood film permit').actor, 'civicdataforge/la-film-permits');
  assert.equal(discover('NYC film permits').actor, 'civicdataforge/nyc-film-permits');
  assert.equal(discover('compare NYC film permits with West Hollywood film permits').state, 'NEED_SCOPE');
  assert.equal(discover('do I have a permit').state, 'NEED_SCOPE');
  assert.equal(discover('x'.repeat(5000)).state, 'NEED_SCOPE');
});

test('routes the four monitoring jobs while preserving ambiguous requests', () => {
  const cases = [
    ['Find roofing permits in Austin', 'building-permits-scraper'],
    ['Compare an RFP amendment', 'sam-gov-bids-scraper'],
    ['Check a contractor license in California', 'contractor-license-lookup'],
    ['Look up a trucking company by USDOT', 'fmcsa-carrier-authority-leads'],
  ];
  for (const [request, slug] of cases) {
    assert.equal(discover(request).actor, `civicdataforge/${slug}`);
  }
  assert.equal(discover('Check an RFP amendment and a contractor license').state, 'NEED_SCOPE');
});
