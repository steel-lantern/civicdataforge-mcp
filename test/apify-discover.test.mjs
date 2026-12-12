import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { discover } from '../guides/apify-discover.mjs';

const catalog = JSON.parse(readFileSync(new URL('../guides/apify-agent-catalog.json', import.meta.url), 'utf8'));

test('each of 24 actors and its exact ID resolve without an execution route', () => {
  const actors = catalog.sections.flatMap(section => section.entries);
  assert.equal(actors.length, 24);
  for (const a of actors) {
    for (const key of [a.actor, a.actorId]) {
      const answer = discover(key);
      assert.equal(answer.actor, a.actor);
      assert.equal(answer.details.arguments.actor, a.actor);
      assert.equal(answer.listing, 'https://apify.com/' + a.actor);
      assert.equal(answer.startsRun, false);
      assert.equal(answer.retrievesEvidence, false);
      assert.equal(answer.authorizesSpend, false);
      assert.equal(answer.state, 'DISCOVERY_ONLY');
    }
  }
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
