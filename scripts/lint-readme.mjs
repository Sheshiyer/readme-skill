#!/usr/bin/env node
/**
 * Lint a README produced or updated by this skill.
 * Usage: node scripts/lint-readme.mjs [readmePath] [--json]
 * Exit 0 when there are no errors. Warnings do not fail.
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2).filter((a) => a !== "--json");
const jsonMode = process.argv.includes("--json");
const readmePath = path.resolve(args[0] || path.join(process.cwd(), "README.md"));

function fail(message) {
  if (jsonMode) {
    process.stdout.write(JSON.stringify({ ok: false, errors: [message], warnings: [] }, null, 2) + "\n");
  } else {
    console.error(message);
  }
  process.exit(2);
}

if (!fs.existsSync(readmePath)) fail(`lint-readme.mjs: file not found: ${readmePath}`);

const text = fs.readFileSync(readmePath, "utf8");
const root = path.dirname(readmePath);
const errors = [];
const warnings = [];

function addError(msg, line) {
  errors.push(line ? `L${line}: ${msg}` : msg);
}
function addWarning(msg, line) {
  warnings.push(line ? `L${line}: ${msg}` : msg);
}

const lines = text.split(/\n/);

const startRe = /<!--\s*readme-gen:start:([a-z0-9-]+)\s*-->/i;
const endRe = /<!--\s*readme-gen:end:([a-z0-9-]+)\s*-->/i;
const stack = [];
const seen = new Set();
lines.forEach((line, i) => {
  const n = i + 1;
  const s = line.match(startRe);
  const e = line.match(endRe);
  if (s) {
    const name = s[1].toLowerCase();
    if (seen.has(name) && !stack.some((x) => x.name === name)) {
      addWarning(`duplicate generated section "${name}"`, n);
    }
    seen.add(name);
    stack.push({ name, line: n });
  }
  if (e) {
    const name = e[1].toLowerCase();
    if (!stack.length) {
      addError(`end marker "${name}" has no start`, n);
      return;
    }
    const top = stack.pop();
    if (top.name !== name) {
      addError(`end marker "${name}" does not match start "${top.name}" at L${top.line}`, n);
    }
  }
});
if (stack.length) {
  for (const open of stack) addError(`start marker "${open.name}" has no end`, open.line);
}

const secretRes = [
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bsk-[A-Za-z0-9]{20,}\b/,
  /\bxai-[A-Za-z0-9]{20,}\b/,
  /\bghp_[A-Za-z0-9]{20,}\b/,
  /\bgithub_pat_[A-Za-z0-9_]{20,}\b/,
  /-----BEGIN (RSA |OPENSSH |EC )?PRIVATE KEY-----/,
  /\b(api[_-]?key|secret[_-]?key|password)\s*[:=]\s*['"][^'"]{8,}['"]/i,
];
lines.forEach((line, i) => {
  if (secretRes.some((re) => re.test(line))) addError("possible secret in README", i + 1);
  if (/\/Users\/|\/Volumes\/|\/home\/[^/\s]+/.test(line) && !/example|placeholder/i.test(line)) {
    addError("local filesystem path in README", i + 1);
  }
});

const badgeCount = (text.match(/img\.shields\.io|skillicons\.dev|capsule-render\.vercel\.app/g) || []).length;
if (badgeCount > 20) addWarning(`too many remote visual URLs (${badgeCount}); curate`);

const headingIdx = [];
lines.forEach((line, i) => {
  if (/^#{1,3} /.test(line)) headingIdx.push(i);
});
for (let i = 0; i < headingIdx.length; i++) {
  const start = headingIdx[i];
  const end = i + 1 < headingIdx.length ? headingIdx[i + 1] : lines.length;
  const body = lines.slice(start + 1, end).join("\n").trim();
  if (!body) addWarning(`empty section "${lines[start]}"`, start + 1);
}

const linkRe = /\[[^\]]+\]\(([^)]+)\)/g;
let lm;
while ((lm = linkRe.exec(text))) {
  const href = lm[1].split(/\s+/)[0].replace(/^<|>$/g, "");
  if (!href || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:")) continue;
  const clean = href.split("#")[0].split("?")[0];
  if (!clean) continue;
  const target = path.resolve(root, clean);
  if (!fs.existsSync(target)) addWarning(`relative link missing: ${href}`);
}

const hero = text.includes("capsule-render.vercel.app/api?type=waving") || text.includes("capsule-render.vercel.app/api?type=rect");
const footer = /capsule-render\.vercel\.app\/api\?type=waving[^"]*section=footer/.test(text);
if (hero && footer) {
  const palettes = [...text.matchAll(/customColorList=([0-9,]+)/g)].map((m) => m[1]);
  if (palettes.length >= 2 && palettes[0] !== palettes[palettes.length - 1]) {
    addWarning("hero and footer Capsule palettes differ");
  }
}

if (!/<div align="center">/.test(text) && /capsule-render/.test(text)) {
  addWarning("hero is not centered with <div align=\"center\">");
}

const result = { ok: errors.length === 0, path: readmePath, errors, warnings };
if (jsonMode) {
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
} else {
  for (const e of errors) console.error("error: " + e);
  for (const w of warnings) console.log("warning: " + w);
  if (errors.length === 0) console.log(`ok: ${path.basename(readmePath)} (${warnings.length} warning${warnings.length === 1 ? "" : "s"})`);
}
process.exit(errors.length ? 1 : 0);
