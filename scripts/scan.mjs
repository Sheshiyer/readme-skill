#!/usr/bin/env node
/**
 * Deterministic repo scan for the readme skill.
 * Usage: node scripts/scan.mjs [repoRoot] [--json]
 * Prints JSON on stdout. Never reads secret files.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const IGNORE_DIRS = new Set([
  ".git",
  ".hg",
  ".svn",
  "node_modules",
  "dist",
  "build",
  "coverage",
  ".next",
  ".turbo",
  ".cache",
  ".venv",
  "venv",
  "__pycache__",
  "target",
  "vendor",
  ".worktrees",
  ".superset",
  ".DS_Store",
]);

const SECRET_NAMES = new Set([
  ".env",
  ".env.local",
  ".env.production",
  ".env.development",
  "credentials.json",
  "id_rsa",
  "id_ed25519",
]);

const LANG_EXT = {
  ".ts": "ts",
  ".tsx": "ts",
  ".js": "js",
  ".jsx": "js",
  ".mjs": "js",
  ".cjs": "js",
  ".py": "py",
  ".rs": "rust",
  ".go": "go",
  ".rb": "ruby",
  ".java": "java",
  ".kt": "kotlin",
  ".swift": "swift",
  ".vue": "vue",
  ".svelte": "svelte",
  ".css": "css",
  ".scss": "css",
  ".html": "html",
  ".sh": "bash",
  ".zsh": "bash",
};

const TECH_HINTS = [
  ["next", /next(\.js)?/i, ["next", "nextjs"]],
  ["react", /\breact\b/i, ["react"]],
  ["vue", /\bvue\b/i, ["vue"]],
  ["svelte", /\bsvelte\b/i, ["svelte"]],
  ["express", /\bexpress\b/i, ["express"]],
  ["fastapi", /\bfastapi\b/i, ["fastapi"]],
  ["django", /\bdjango\b/i, ["django"]],
  ["flask", /\bflask\b/i, ["flask"]],
  ["prisma", /\bprisma\b/i, ["prisma"]],
  ["drizzle", /\bdrizzle\b/i, ["drizzle"]],
  ["postgres", /postgres|postgresql/i, ["postgres"]],
  ["redis", /\bredis\b/i, ["redis"]],
  ["mongo", /mongodb|\bmongoose\b/i, ["mongodb"]],
  ["docker", /docker/i, ["docker"]],
  ["tailwind", /tailwind/i, ["tailwind"]],
  ["graphql", /graphql/i, ["graphql"]],
  ["typescript", /typescript/i, ["ts"]],
];

function argRoot() {
  const args = process.argv.slice(2).filter((a) => a !== "--json");
  return path.resolve(args[0] || process.cwd());
}

function readText(file) {
  try {
    return fs.readFileSync(file, "utf8");
  } catch {
    return "";
  }
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
}

function exists(file) {
  try {
    fs.accessSync(file);
    return true;
  } catch {
    return false;
  }
}

function git(root, args) {
  try {
    return execFileSync("git", ["-C", root, ...args], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 5000,
    }).trim();
  } catch {
    return "";
  }
}

function walk(root, maxFiles = 4000) {
  const files = [];
  const stack = [root];
  while (stack.length && files.length < maxFiles) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const ent of entries) {
      if (ent.name.startsWith(".") && ent.name !== ".github" && ent.name !== ".planning" && ent.name !== ".project") {
        if (ent.isDirectory()) continue;
      }
      if (IGNORE_DIRS.has(ent.name) || SECRET_NAMES.has(ent.name)) continue;
      const full = path.join(dir, ent.name);
      if (ent.isSymbolicLink()) continue;
      if (ent.isDirectory()) {
        stack.push(full);
      } else if (ent.isFile()) {
        files.push(full);
      }
    }
  }
  return files;
}

function parseGithub(remote) {
  if (!remote) return null;
  const m = remote.match(/github\.com[:/]([^/]+)\/([^/.]+)(?:\.git)?/i);
  if (!m) return null;
  return { owner: m[1], repo: m[2] };
}

function parseTomlName(text) {
  const name = text.match(/^\s*name\s*=\s*"([^"]+)"/m);
  const version = text.match(/^\s*version\s*=\s*"([^"]+)"/m);
  const description = text.match(/^\s*description\s*=\s*"([^"]+)"/m);
  const license = text.match(/^\s*license\s*=\s*"([^"]+)"/m);
  return {
    name: name ? name[1] : "",
    version: version ? version[1] : "",
    description: description ? description[1] : "",
    license: license ? license[1] : "",
  };
}

function licenseFromFile(root) {
  for (const name of ["LICENSE", "LICENSE.md", "LICENSE.txt", "COPYING"]) {
    const text = readText(path.join(root, name));
    if (!text) continue;
    if (/MIT License/i.test(text)) return "MIT";
    if (/Apache License/i.test(text)) return "Apache-2.0";
    if (/GNU GENERAL PUBLIC LICENSE/i.test(text) && /Version 3/i.test(text)) return "GPL-3.0";
    if (/BSD 3-Clause/i.test(text)) return "BSD-3-Clause";
    const spdx = text.match(/SPDX-License-Identifier:\s*([A-Za-z0-9.+-]+)/);
    if (spdx) return spdx[1];
  }
  return "";
}

function extractMarkers(readme) {
  const names = [];
  const re = /<!--\s*readme-gen:start:([a-z0-9-]+)\s*-->/gi;
  let m;
  while ((m = re.exec(readme))) names.push(m[1]);
  return names;
}

function detectMonorepo(root, pkg) {
  if (pkg?.workspaces) return true;
  for (const file of ["pnpm-workspace.yaml", "lerna.json", "nx.json", "turbo.json", "Cargo.toml", "go.work"]) {
    if (exists(path.join(root, file))) {
      if (file === "Cargo.toml") {
        const t = readText(path.join(root, file));
        if (/\[workspace\]/.test(t)) return true;
        continue;
      }
      return true;
    }
  }
  return ["packages", "apps", "crates"].some((d) => exists(path.join(root, d)));
}

function classify({ pkg, tech, langs, bin, monorepo, skill }) {
  if (skill) return "agent-skill";
  if (monorepo) return "monorepo";
  const set = new Set(tech);
  if (["next", "react", "vue", "svelte"].some((t) => set.has(t))) return "web";
  if (["express", "fastapi", "django", "flask"].some((t) => set.has(t))) return "api";
  if (bin) return "cli";
  if (langs.includes("py") && (set.has("torch") || set.has("tensorflow"))) return "ml";
  if (set.has("docker") && langs.length <= 2) return "devops";
  if (pkg && !bin) return "library";
  if (langs.includes("go") || langs.includes("rust")) return bin ? "cli" : "library";
  return "other";
}

function scan(root) {
  const pkg = readJson(path.join(root, "package.json"));
  const cargo = exists(path.join(root, "Cargo.toml")) ? parseTomlName(readText(path.join(root, "Cargo.toml"))) : null;
  const pyproject = readText(path.join(root, "pyproject.toml"));
  const py = pyproject ? parseTomlName(pyproject) : null;
  const goMod = readText(path.join(root, "go.mod"));

  const name =
    pkg?.name ||
    cargo?.name ||
    py?.name ||
    (goMod.match(/^module\s+(\S+)/m) || [])[1] ||
    path.basename(root);

  const description = pkg?.description || cargo?.description || py?.description || "";
  const version = pkg?.version || cargo?.version || py?.version || "";
  const license = pkg?.license || cargo?.license || py?.license || licenseFromFile(root);

  const files = walk(root);
  const langCounts = {};
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const lang = LANG_EXT[ext];
    if (!lang) continue;
    langCounts[lang] = (langCounts[lang] || 0) + 1;
  }
  const languages = Object.entries(langCounts)
    .map(([id, filesCount]) => ({ id, files: filesCount }))
    .sort((a, b) => b.files - a.files);

  const depNames = Object.keys({
    ...(pkg?.dependencies || {}),
    ...(pkg?.devDependencies || {}),
    ...(pkg?.peerDependencies || {}),
  }).join(" ");
  const basenames = new Set(files.map((f) => path.basename(f)));
  const tech = new Set();
  if (pkg || langCounts.js || langCounts.ts) tech.add("node");
  if (langCounts.ts) tech.add("ts");
  if (langCounts.py) tech.add("py");
  if (langCounts.rust) tech.add("rust");
  if (langCounts.go) tech.add("go");
  for (const [, re, slugs] of TECH_HINTS) {
    if (re.test(depNames)) slugs.forEach((s) => tech.add(s));
  }
  const fileHints = [
    [["next.config.js", "next.config.mjs", "next.config.ts"], ["next", "nextjs"]],
    [["nuxt.config.ts", "nuxt.config.js"], ["vue"]],
    [["svelte.config.js", "svelte.config.ts"], ["svelte"]],
    [["vite.config.ts", "vite.config.js"], ["vite"]],
    [["Dockerfile", "docker-compose.yml", "docker-compose.yaml", "compose.yml"], ["docker"]],
    [["tailwind.config.js", "tailwind.config.ts"], ["tailwind"]],
    [["prisma.schema", "schema.prisma"], ["prisma"]],
  ];
  for (const [names, slugs] of fileHints) {
    if (names.some((n) => exists(path.join(root, n)) || basenames.has(n))) {
      slugs.forEach((s) => tech.add(s));
    }
  }

  const workflowsDir = path.join(root, ".github", "workflows");
  const workflows = exists(workflowsDir)
    ? fs.readdirSync(workflowsDir).filter((n) => /\.(yml|yaml)$/.test(n))
    : [];

  const testsPresent = files.some((f) => /(^|\/)(tests?|__tests__|spec)(\/|$)/i.test(f) || /\.(test|spec)\./i.test(f));
  const typesPresent = Boolean(pkg?.devDependencies?.typescript || pkg?.dependencies?.typescript || exists(path.join(root, "tsconfig.json")));
  const lintPresent = Boolean(
    pkg?.devDependencies?.eslint ||
      pkg?.devDependencies?.prettier ||
      exists(path.join(root, ".eslintrc.json")) ||
      exists(path.join(root, "eslint.config.js"))
  );

  const readmePath = ["README.md", "Readme.md", "readme.md"].map((n) => path.join(root, n)).find(exists);
  const readme = readmePath ? readText(readmePath) : "";
  const markers = extractMarkers(readme);

  const origin = git(root, ["remote", "get-url", "origin"]);
  const github = parseGithub(origin);
  const latestTag = git(root, ["describe", "--tags", "--abbrev=0"]);
  const headDate = git(root, ["log", "-1", "--format=%cI"]);
  const isGit = exists(path.join(root, ".git")) || git(root, ["rev-parse", "--is-inside-work-tree"]) === "true";

  const srcDirs = ["src", "lib", "app", "apps", "packages", "cmd", "internal", "scripts", "references"]
    .filter((d) => exists(path.join(root, d)));

  const bin = Boolean(pkg?.bin) || exists(path.join(root, "bin"));
  const monorepo = detectMonorepo(root, pkg);
  const skill = exists(path.join(root, "SKILL.md"));
  const packages = [];
  if (monorepo) {
    for (const base of ["packages", "apps", "crates"]) {
      const dir = path.join(root, base);
      if (!exists(dir)) continue;
      try {
        for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
          if (ent.isDirectory() && !ent.name.startsWith(".")) packages.push(`${base}/${ent.name}`);
        }
      } catch {
        /* ignore */
      }
    }
  }

  const personality = classify({
    pkg,
    tech: [...tech],
    langs: languages.map((l) => l.id),
    bin,
    monorepo,
    skill,
  });

  const releaseDocs = ["CHANGELOG.md", "CHANGELOG", ".github/RELEASE_NOTES.md", "docs/release-checklist.md"]
    .filter((rel) => exists(path.join(root, rel)));

  return {
    root,
    name: String(name).replace(/^@[^/]+\//, ""),
    description,
    version,
    license: license || "",
    personality,
    languages,
    tech: [...tech].sort(),
    github,
    remotes: origin ? [{ name: "origin", url: origin }] : [],
    git: {
      present: isGit,
      latestTag: latestTag || null,
      headDate: headDate || null,
    },
    ci: { workflows },
    tests: { present: testsPresent },
    docs: {
      readme: Boolean(readmePath),
      contributing: exists(path.join(root, "CONTRIBUTING.md")),
      changelog: exists(path.join(root, "CHANGELOG.md")),
      codeOfConduct: exists(path.join(root, "CODE_OF_CONDUCT.md")),
      envExample: exists(path.join(root, ".env.example")),
    },
    structure: { srcDirs, bin, monorepo, packages, skill },
    health: {
      ci: workflows.length > 0,
      tests: testsPresent,
      types: typesPresent,
      lint: lintPresent,
      docs: Boolean(readmePath),
    },
    markers,
    projectDocs: {
      planning: exists(path.join(root, ".planning")),
      isa: exists(path.join(root, "ISA.md")),
      agents: exists(path.join(root, "AGENTS.md")),
      handoff: exists(path.join(root, ".project", "HANDOFF.md")),
      projectMd: exists(path.join(root, ".planning", "PROJECT.md")) || exists(path.join(root, "PROJECT.md")),
    },
    releaseDocs,
    funding: exists(path.join(root, ".github", "FUNDING.yml")),
    generatedAt: new Date().toISOString(),
  };
}

const root = argRoot();
if (!exists(root)) {
  console.error(`scan.mjs: path not found: ${root}`);
  process.exit(2);
}
const result = scan(root);
process.stdout.write(JSON.stringify(result, null, 2) + "\n");
