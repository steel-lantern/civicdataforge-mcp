import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { TOOL_DEFINITIONS, callActorTool } from "../server.mjs";

test("publishes exactly the sixteen CivicDataForge tools with bounded schemas", () => {
  assert.equal(TOOL_DEFINITIONS.length, 16);
  assert.deepEqual(
    TOOL_DEFINITIONS.map((tool) => tool.name),
    [
      "civicdataforge-evidence-gateway",
      "str-permit-registry",
      "fl-dbpr-vacation-rentals",
      "property-violations",
      "building-permits-scraper",
      "contractor-license-lookup",
      "leie-exclusion-screening",
      "restaurant-inspection-scores",
      "multistate-childcare-licensing",
      "texas-childcare-licensing",
      "fmcsa-carrier-authority-leads",
      "epa-echo-facility-compliance",
      "cross-border-restricted-party-evidence",
      "sam-gov-bids-scraper",
      "nyc-film-permits",
      "la-film-permits",
    ],
  );
  for (const tool of TOOL_DEFINITIONS) {
    assert.equal(tool.inputSchema.type, "object");
    assert.ok(Object.keys(tool.inputSchema.properties ?? {}).length > 0);
    assert.ok(tool.title && tool.title !== tool.name, `${tool.name} keeps a human-readable title`);
    assert.ok(tool.description.length >= 100, `${tool.name} keeps a task-routing description`);
    assert.match(tool.description, /^Use /);
    assert.match(tool.description, /APIFY_TOKEN/);
    assert.match(tool.description, /consume Apify usage/);
    assert.match(tool.description, /60 seconds/);
    assert.match(tool.description, /1,000 source-linked rows/);
    assert.equal(tool.annotations.readOnlyHint, false);
    assert.equal(tool.annotations.destructiveHint, false);
    assert.equal(tool.annotations.idempotentHint, false);
    assert.equal(tool.annotations.openWorldHint, true);
  }
});

test("refuses calls without a real caller-supplied token while retaining tool discovery", async () => {
  const result = await callActorTool("str-permit-registry", {}, { token: "placeholder" });
  assert.equal(result.isError, true);
  assert.match(result.content[0].text, /APIFY_TOKEN_REQUIRED/);
});

test("dispatches to the bound Actor and returns dataset rows", async () => {
  let calledActor;
  let calledInput;
  const mockClient = {
    actor(actorId) {
      calledActor = actorId;
      return {
        async call(input) {
          calledInput = input;
          return { id: "run-1", status: "SUCCEEDED", defaultDatasetId: "dataset-1" };
        },
      };
    },
    dataset(datasetId) {
      assert.equal(datasetId, "dataset-1");
      return { async listItems() { return { items: [{ permitId: "P-1" }] }; } };
    },
  };

  const result = await callActorTool("str-permit-registry", { city: "Orlando" }, {
    token: "test-token",
    clientFactory: () => mockClient,
  });
  assert.equal(result.isError, false);
  assert.equal(calledActor, "civicdataforge/str-permit-registry");
  assert.deepEqual(calledInput, { city: "Orlando" });
  assert.match(result.content[0].text, /"itemCount": 1/);
});

test("routes the input unchanged to its direct Actor and returns explicit evidence rows", async () => {
  const input = {
    companies: ["USDOT 264184"],
    maxResults: 10,
  };
  let actorId;
  let calledInput;
  const mockClient = {
    actor(id) {
      actorId = id;
      return { async call(value, options) {
        calledInput = value;
        assert.deepEqual(options, { waitSecs: 60 });
        return { id: "run-no-1", status: "SUCCEEDED", defaultDatasetId: "dataset-no-1" };
      } };
    },
    dataset(id) {
      assert.equal(id, "dataset-no-1");
      return { async listItems(options) {
        assert.deepEqual(options, { limit: 1000 });
        return { items: [{ decision: "MATCH", dotNumber: "264184", procurement_verdict: false }] };
      } };
    },
  };
  const result = await callActorTool("fmcsa-carrier-authority-leads", input, { token: "test-token", clientFactory: () => mockClient });
  assert.equal(result.isError, false);
  assert.equal(actorId, "civicdataforge/fmcsa-carrier-authority-leads");
  assert.deepEqual(calledInput, input);
  assert.match(result.content[0].text, /"decision": "MATCH"/);
  assert.match(result.content[0].text, /"procurement_verdict": false/);
});

test("negative paths fail closed before or at the Actor boundary", async () => {
  let clientCreated = false;
  const noToken = await callActorTool("fmcsa-carrier-authority-leads", { companies: [] }, {
    token: "placeholder",
    clientFactory: () => { clientCreated = true; throw new Error("must not run"); },
  });
  assert.equal(noToken.isError, true);
  assert.equal(clientCreated, false);
  assert.match(noToken.content[0].text, /APIFY_TOKEN_REQUIRED/);

  const unknown = await callActorTool("no-such-tool", {}, { token: "test-token" });
  assert.equal(unknown.isError, true);
  assert.match(unknown.content[0].text, /Unknown tool/);

  const deniedClient = { actor() { return { async call() { throw new Error("Actor not found or caller lacks access"); } }; } };
  const denied = await callActorTool("fmcsa-carrier-authority-leads", { companies: [] }, { token: "test-token", clientFactory: () => deniedClient });
  assert.equal(denied.isError, true);
  assert.match(denied.content[0].text, /ACTOR_CALL_FAILED/);
  assert.match(denied.content[0].text, /civicdataforge\/fmcsa-carrier-authority-leads/);

  const unfinishedClient = { actor() { return { async call() { return { id: "run-no-timeout", status: "RUNNING", defaultDatasetId: null }; } }; } };
  const unfinished = await callActorTool("fmcsa-carrier-authority-leads", { companies: [] }, { token: "test-token", clientFactory: () => unfinishedClient });
  assert.equal(unfinished.isError, false);
  assert.match(unfinished.content[0].text, /did not finish successfully within the bounded wait/);
});

test("dispatches building-permits-scraper and surfaces REPORT.html and LEADS-READY.csv KV store URLs", async () => {
  let calledActor;
  const mockClient = {
    actor(actorId) {
      calledActor = actorId;
      return {
        async call() {
          return {
            id: "run-in-1",
            status: "SUCCEEDED",
            defaultDatasetId: "ds-in-1",
            defaultKeyValueStoreId: "kv-in-1",
          };
        },
      };
    },
    dataset(id) {
      assert.equal(id, "ds-in-1");
      return { async listItems() { return { items: [{ contractor: "Example Roofing LLC", permitId: "2026-000001" }] }; } };
    },
  };
  const result = await callActorTool("building-permits-scraper", { cities: ["austin"] }, {
    token: "test-token",
    clientFactory: () => mockClient,
  });
  assert.equal(result.isError, false);
  assert.equal(calledActor, "civicdataforge/building-permits-scraper");
  const parsed = JSON.parse(result.content[0].text);
  assert.equal(parsed.reportUrl, "https://api.apify.com/v2/key-value-stores/kv-in-1/records/REPORT.html");
  assert.equal(parsed.csvUrl, "https://api.apify.com/v2/key-value-stores/kv-in-1/records/LEADS-READY.csv");
  assert.equal(parsed.itemCount, 1);
});
