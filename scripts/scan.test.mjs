#!/usr/bin/env node
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const skillRoot = path.resolve(here, "..");
const scanJs = path.join(here, "scan.mjs");
const lintJs = path.join(here, "lint-readme.mjs");

function run(file, args, cwd) {
  return spawnSync(process.execPath, [file, ...args], {
    encoding: "utf8",
    cwd: cwd || skillRoot,
  });
}

describe("scan.mjs", () => {
  it("scans this skill repo as an agent-skill", () => {
    const r = run(scanJs, [skillRoot, "--json"]);
    assert.equal(r.status, 0, r.stderr);
    const data = JSON.parse(r.stdout);
    assert.equal(data.personality, "agent-skill");
    assert.equal(data.license, "MIT");
    assert.equal(data.structure.skill, true);
    assert.ok(data.tech.includes("node"));
    assert.equal(data.docs.readme, true);
  });

  it("parses a GitHub remote without network", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "readme-scan-"));
    fs.writeFileSync(path.join(tmp, "package.json"), JSON.stringify({ name: "demo", version: "1.2.3", license: "MIT" }));
    spawnSync("git", ["init"], { cwd: tmp, encoding: "utf8" });
    spawnSync("git", ["remote", "add", "origin", "https://github.com/Acme/demo.git"], { cwd: tmp });
    const r = run(scanJs, [tmp, "--json"]);
    assert.equal(r.status, 0, r.stderr);
    const data = JSON.parse(r.stdout);
    assert.deepEqual(data.github, { owner: "Acme", repo: "demo" });
    assert.equal(data.version, "1.2.3");
    fs.rmSync(tmp, { recursive: true, force: true });
  });
});

describe("lint-readme.mjs", () => {
  it("accepts paired markers", () => {
    const fixture = path.join(skillRoot, "examples", "good-readme.md");
    const r = run(lintJs, [fixture, "--json"]);
    assert.equal(r.status, 0, r.stderr + r.stdout);
    const data = JSON.parse(r.stdout);
    assert.equal(data.ok, true);
  });

  it("fails unpaired markers and secrets", () => {
    const fixture = path.join(skillRoot, "examples", "bad-readme.md");
    const r = run(lintJs, [fixture, "--json"]);
    assert.equal(r.status, 1);
    const data = JSON.parse(r.stdout);
    assert.equal(data.ok, false);
    assert.ok(data.errors.some((e) => /no end/.test(e)));
    assert.ok(data.errors.some((e) => /secret/.test(e)));
  });
});
