// Keeps this repository in step with the public CivicDataForge products on Apify.
// Brings schemas/, the titles in tools.json and guides/apify-agent-catalog.json in line with the live Apify products.
// It reads public metadata only: no token, no run, no charge. Products are asked for by Apify id, so a changed address is noticed.
// Usage: node scripts/sync-schemas.mjs          write the files
//        node scripts/sync-schemas.mjs --check  change nothing; exit 1 and name what is out of date
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = new URL("../", import.meta.url);
const API = "https://api.apify.com/v2";
const read = (file) => readFileSync(new URL(file, ROOT), "utf8").replace(/\r\n/g, "\n");
const text = (value) => `${JSON.stringify(value, null, 2)}\n`;

// Settings that only Apify's own web form uses. isSecret stays, so a secret field is still marked as one.
const FORM_ONLY = new Set(["editor", "prefill", "example", "sectionCaption", "sectionDescription", "enumSuggestedValues", "placeholderKey", "placeholderValue", "resourceType", "resourcePermissions", "dateType", "unit"]);
export function tidySchema(value) {
  if (Array.isArray(value)) return value.map(tidySchema);
  if (!value || typeof value !== "object") return value;
  // Inside "properties" the keys are field names, never form settings.
  const inner = (key, item) => {
    if (key === "properties") return Object.fromEntries(Object.entries(item).map(([name, field]) => [name, tidySchema(field)]));
    return ["default", "enum", "enumTitles", "required"].includes(key) ? item : tidySchema(item);
  };
  return Object.fromEntries(Object.entries(value).filter(([key]) => !FORM_ONLY.has(key)).map(([key, item]) => [key, inner(key, item)]));
}

// A 404 is an answer. Anything else that is not a success is retried and then stops the caller: "could not check" is never "fine".
async function lookUp(path, get = fetch) {
  for (let attempt = 0; ; attempt++) {
    let problem;
    try {
      const response = await get(API + path, { signal: AbortSignal.timeout(30000) });
      if (response.ok) return (await response.json()).data;
      if (response.status === 404) return null;
      problem = `HTTP ${response.status}`;
    } catch (error) {
      problem = error.message;
    }
    if (attempt >= 2) throw new Error(`Could not check ${path}: ${problem}`);
    await new Promise((done) => setTimeout(done, get === fetch ? 1500 * (attempt + 1) : 0));
  }
}

async function fourAtATime(items, work) {
  const results = [];
  for (let i = 0; i < items.length; i += 4) results.push(...await Promise.all(items.slice(i, i + 4).map(work)));
  return results;
}

/** The given product addresses that a visitor cannot open on Apify today. */
export async function notPublic(names, get = fetch) {
  const answers = await fourAtATime([...new Set(names)], async (name) => {
    const actor = await lookUp(`/acts/civicdataforge~${name}`, get);
    return actor?.name === name && actor.isPublic === true && actor.isDeprecated !== true ? null : name;
  });
  return answers.filter(Boolean);
}

export async function readLive(tools, get = fetch) {
  return fourAtATime(tools, async (tool) => {
    const actor = await lookUp(`/acts/${tool.apifyId}`, get);
    if (actor?.isPublic !== true || actor.username !== "civicdataforge") throw new Error(`${tool.name} is not public on Apify`);
    const build = await lookUp(`/acts/${tool.apifyId}/builds/default`, get);
    const form = build?.inputSchema ?? build?.actorDefinition?.input;
    const schema = typeof form === "string" ? JSON.parse(form) : form;
    if (!schema?.properties) throw new Error(`${tool.name} shows no input form on Apify`);
    return { tool, address: actor.name, title: actor.title, schema: tidySchema(schema) };
  });
}

/** What every generated file should say, given the live products. */
export function build(live, files = read) {
  const out = {};
  for (const product of live) out[`schemas/${product.tool.name}.json`] = text(product.schema);
  out["tools.json"] = text(live.map(({ tool, title }) => ({ ...tool, title })));

  const catalog = JSON.parse(files("guides/apify-agent-catalog.json"));
  const byActor = new Map(live.map((product) => [`civicdataforge/${product.tool.name}`, product]));
  const before = JSON.stringify([catalog.sections, catalog.actorCount]);
  const listed = catalog.sections.flatMap((section) => section.entries.map((entry) => entry.actor));
  const wrong = [...listed.filter((actor) => !byActor.has(actor)), ...[...byActor.keys()].filter((actor) => !listed.includes(actor))];
  if (wrong.length || new Set(listed).size !== listed.length) throw new Error(`guides/apify-agent-catalog.json and tools.json list different products: ${wrong.join(", ")}`);
  for (const section of catalog.sections) {
    section.entries = section.entries.map(({ actor, task, audience, firstRun, example }) => {
      const { tool, title } = byActor.get(actor), page = `https://apify.com/${actor}`;
      return { actor, title, actorId: tool.apifyId, task, audience, firstRun, apifyStorePage: page, apiReference: `${page}/api`, pricingPage: `${page}/pricing`, mcpToolName: actor.replace("/", "--"), ...(example ? { example } : {}) };
    });
  }
  catalog.actorCount = listed.length;
  if (JSON.stringify([catalog.sections, catalog.actorCount]) !== before) catalog.publicActorReadbackAt = new Date().toISOString();
  out["guides/apify-agent-catalog.json"] = text(catalog);
  return out;
}

export function outOfDate(out, files = read) {
  const extra = readdirSync(new URL("schemas/", ROOT)).map((file) => `schemas/${file}`).filter((file) => !(file in out));
  const changed = Object.entries(out).filter(([file, wanted]) => {
    try { return files(file) !== wanted; } catch { return true; }
  }).map(([file]) => file);
  return { changed, extra };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes("--check");
  const live = await readLive(JSON.parse(read("tools.json")));
  const out = build(live), { changed, extra } = outOfDate(out);
  if (!check) for (const file of changed) writeFileSync(new URL(file, ROOT), out[file]);
  console.log(`${live.length} public products. ${changed.length ? `${check ? "Out of date" : "Written"}: ${changed.join(", ")}` : "Every form matches Apify."}`);
  if (extra.length) console.log(`Not a listed product, remove by hand: ${extra.join(", ")}`);
  const moved = live.filter((product) => product.address !== product.tool.name);
  for (const { tool, address } of moved) console.log(`Address differs: this repository says ${tool.name}, Apify says ${address}`);
  if (extra.length || moved.length || (check && changed.length)) process.exitCode = 1;
}
