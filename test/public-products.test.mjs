// Uses a stubbed client for calls and reads the public product pages.
// Holds everything this repository says about a product against Apify's public metadata. Needs the internet; no token, no run.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { callActorTool, TOOL_DEFINITIONS } from "../server.mjs";
import { build, notPublic, outOfDate, readLive } from "../scripts/sync-schemas.mjs";
import { problems } from "./check-input.mjs";

const ROOT = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, ROOT), "utf8").replace(/\r\n/g, "\n");
const tools = JSON.parse(read("tools.json"));

// Every file a visitor reads. The changelog may name what was removed; the 1.1.0 receipt is a dated record.
const pages = ["", "guides/", "guides/n8n/"].flatMap((dir) => readdirSync(new URL(dir || "./", ROOT)).map((name) => dir + name))
  .filter((file) => /\.(md|json|mjs|txt)$/.test(file) && !/^(package-lock\.json|CHANGELOG\.md|RELEASE-VERIFICATION.*)$/.test(file));
const mentions = (text) => [...text.matchAll(/civicdataforge(?:\/|~|--)([a-z0-9]+(?:-[a-z0-9]+)+)/g)].map((match) => match[1]);
const listed = [...new Set([...tools.map((tool) => tool.name), ...pages.flatMap((file) => mentions(read(file)))])];

const GONE = ["ad-to-offer-tracker", "ai-citation-qa", "bulk-email-verifier-deliverability", "commercial-lease-change-watch", "github-repo-discovery-watch", "google-ads-transparency-all-in", "job-feed-cleanup", "linkedin-ad-change-watch", "mobile-release-incident-feed", "retail-price-stock-watch", "shortform-video-transcript-extractor", "reddit-buying-intent-fast-scraper", "amazon-review-defect-alerts",
  "evidence-review-workflow", "devto-publication-evidence", "earth-observation-evidence", "civic-telemetry-spine",
  "music-publishing-splits", "rfp-amendment-alerts", "permit-milestone-leads", "us-contractor-license-leads",
  // Sold on Apify as products of their own, not through this connector.
  "india-company-registry", "norway-company-evidence", "used-equipment-sold-comps"];

const answer = (status, data) => ({ ok: status === 200, status, json: async () => ({ data }) });

test("control: the public check names a missing, private, deprecated or moved product and passes a good one", async () => {
  const shop = {
    good: answer(200, { name: "good", isPublic: true }),
    private: answer(200, { name: "private", isPublic: false }),
    old: answer(200, { name: "old", isPublic: true, isDeprecated: true }),
    moved: answer(200, { name: "elsewhere", isPublic: true }),
  };
  const get = async (url) => shop[url.split("~").pop()] ?? answer(404);
  assert.deepEqual(await notPublic(["good", "missing", "private", "old", "moved"], get), ["missing", "private", "old", "moved"]);
  await assert.rejects(notPublic(["good"], async () => answer(503)), /Could not check/, "no answer must never count as public");
});

test("control: the example check catches an unknown field, a wrong choice and a missing field", () => {
  const form = { type: "object", required: ["city"], properties: { city: { type: "string", enum: ["nyc"] }, max: { type: "integer", maximum: 5 } } };
  assert.deepEqual(problems({ city: "nyc", max: 5 }, form), []);
  assert.equal(problems({ city: "rome", max: 6, limit: 1 }, form).length, 3);
  assert.equal(problems({}, form).length, 1);
});

test("no page names a product that is gone or had another address", () => {
  const found = pages.flatMap((file) => GONE.filter((name) => read(file).includes(name)).map((name) => `${file}: ${name}`));
  assert.deepEqual(found, []);
});

test("the tools, the catalog and its page list the same products, and every named product is one of them", () => {
  const names = tools.map((tool) => tool.name).sort();
  assert.equal(new Set(names).size, 16);
  assert.deepEqual([...listed].sort(), names);
  assert.deepEqual([...new Set(mentions(read("guides/apify-agent-catalog.md")))].sort(), names);
  assert.deepEqual([...new Set(mentions(read("guides/apify-agent-catalog.json")))].sort(), names);
  for (const name of names) assert.ok(read("README.md").includes(`\`${name}\``), `README.md lists ${name}`);
});

test("every input example in the guides fits the form of the product named above it", () => {
  let checked = 0;
  for (const file of pages.filter((name) => /^guides\/[^/]+\.md$/.test(name))) {
    let product = null;
    for (const [, name, example] of read(file).matchAll(/apify\.com\/civicdataforge\/([a-z0-9-]+)|```json\n([\s\S]*?)```/g)) {
      if (name) { product = name; continue; }
      assert.deepEqual(problems(JSON.parse(example), JSON.parse(read(`schemas/${product}.json`))), [], `${file}, ${product}`);
      checked++;
    }
  }
  assert.ok(checked >= 6, `only ${checked} examples found`);
});

test("an argument from the older property form still reaches the product unchanged", async () => {
  const input = { cities: ["chicago"], status: "open", maxRecordsPerCity: 5 };
  let sent;
  const client = { actor: () => ({ call: async (value) => { sent = value; return { id: "r", status: "RUNNING" }; } }) };
  await callActorTool("property-violations", input, { token: "test-token", clientFactory: () => client });
  assert.deepEqual(sent, input);
  for (const tool of TOOL_DEFINITIONS) assert.notEqual(tool.inputSchema.additionalProperties, false, `${tool.name} would refuse older arguments`);
});

test("live: every form and title equals the one on Apify today", async () => {
  const { changed, extra } = outOfDate(build(await readLive(tools)));
  assert.deepEqual({ changed, extra }, { changed: [], extra: [] }, "run: npm run sync");
});

test("live: every listed product is public on Apify at the address given here", async () => {
  assert.deepEqual(await notPublic(listed), []);
});
