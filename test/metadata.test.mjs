import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

async function json(relative) {
  return JSON.parse(await readFile(new URL(relative, import.meta.url), "utf8"));
}

test("local package matches its lock and source; hosted registry has its own version and optional auth", async () => {
  const [pkg, lock, server, source, schemas] = await Promise.all([
    json("../package.json"),
    json("../package-lock.json"),
    json("../server.json"),
    readFile(new URL("../server.mjs", import.meta.url), "utf8"),
    readdir(new URL("../schemas/", import.meta.url)),
  ]);
  assert.equal(pkg.version, "1.5.0");
  assert.equal(lock.version, pkg.version);
  assert.equal(lock.packages[""].version, pkg.version);
  assert.equal(server.version, "1.4.5");
  assert.match(source, /name: "civicdataforge", version: "1\.5\.0"/);
  assert.match(pkg.description, /sixteen CivicDataForge/);
  assert.match(server.description, /No-key city STR permit checks/);
  assert(server.description.length <= 100, "MCP Registry description must not exceed 100 characters");
  assert.equal(schemas.filter((name) => name.endsWith(".json")).length, 16);

  const remote = new URL(server.remotes[0].url);
  assert.equal(remote.href, "https://civicdataforge.steellantern.com/mcp");
  assert.equal(server.remotes[0].headers[0].name, "X-Apify-Token");
  assert.match(server.remotes[0].headers[0].description, /Discovery and the free permit helper require neither/);
  assert.equal(server.remotes[0].headers[0].isRequired ?? false, false);
  assert.equal(server.remotes[0].headers[0].isSecret, true);
});
