<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=2,3&height=200&text=readme&fontSize=60&fontAlignY=35&desc=Scan%20a%20repo.%20Write%20a%20README%20a%20stranger%20can%20trust.&descAlignY=55&fontColor=ffffff" width="100%" />

<!-- readme-gen:start:badges -->
![Agent Skill](https://img.shields.io/badge/Agent_Skill-v2.0.0-3B82F6?style=flat-square)
![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=flat-square)
![Node](https://img.shields.io/badge/scan%2Flint-node-339933?style=flat-square)
<!-- readme-gen:end:badges -->

<!-- readme-gen:start:tech-stack -->
<p align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,js,git&theme=dark" alt="Tech stack" />
</p>
<!-- readme-gen:end:tech-stack -->

</div>

<!-- readme-gen:start:hook -->
> Most README generators fill a form. This skill **scans the repository**, classifies it, and writes Markdown a stranger can trust in ten seconds. Visual chrome is optional. Honesty is not.
<!-- readme-gen:end:hook -->

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=2,3&height=1" width="100%" />

<!-- readme-gen:start:features -->
<table>
<tr>
<td width="50%" valign="top">

### Repo-aware
`scripts/scan.mjs` reads manifests, languages, CI, tests, and git remotes. It never opens `.env` or credential files.

</td>
<td width="50%" valign="top">

### Merge-safe
Generated blocks sit in `<!-- readme-gen -->` markers. Hand-written sections stay put on `--update`.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Host-agnostic
Works as a standalone Agent Skill on Claude Code, Codex, Cursor, Grok, OpenCode, and Craft.

</td>
<td width="50%" valign="top">

### Temperance spoke
Already routed from `citrinitas-build-documents` → `documents-orchestrator` → this skill. No new hook or organ.

</td>
</tr>
</table>
<!-- readme-gen:end:features -->

## Install

Copy this folder into the host skills directory. Keep `SKILL.md` at the root of the skill.

```bash
# Claude Code (project)
mkdir -p .claude/skills/readme
cp -R SKILL.md icon.svg scripts references .claude/skills/readme/

# Cursor / Codex / Grok user skills
cp -R SKILL.md icon.svg scripts references ~/.agents/skills/readme
```

Temperance operators: the live spoke is `~/.agents/skill-clusters/skills/readme`. Do not add `skill-clusters/skills` to a startup scan. Load this file on demand.

## Usage

```
/readme                         # scan cwd, write README.md
/readme /path/to/repo           # scan another checkout
/readme --style terminal        # ASCII hero
/readme --style minimal         # title, hook, install, license
/readme --update                # merge marked sections
/readme --contributing          # also write CONTRIBUTING.md
/readme --badges for-the-badge  # override badge style
```

## How it works

```
Observe  node scripts/scan.mjs <root> --json
Think    classify personality (cli / web / api / library / …)
Plan     at most three questions, or none on a valid merge
Build    Markdown with markers; GitHub badges only if origin is GitHub
Verify   node scripts/lint-readme.mjs README.md
```

<!-- readme-gen:start:architecture -->
```mermaid
graph LR
  A[citrinitas-build-documents] --> B[documents-orchestrator]
  B --> C[readme spoke]
  C --> D[scan.mjs]
  C --> E[README.md]
  E --> F[lint-readme.mjs]
  B --> G[notebooklm / changelog / screenshots]
```
<!-- readme-gen:end:architecture -->

Sibling document work stays on sibling spokes: `changelog-generator`, `notebooklm`, `mintlify`, `screenshots`, `mermaid-to-gif`.

## Verify this repo

```bash
node scripts/scan.mjs . --json
node scripts/lint-readme.mjs README.md
node --test scripts/scan.test.mjs
```

<!-- readme-gen:start:health -->
## Project health

| Signal | Status |
|---|---|
| Tests | `node --test` on scan and lint |
| License | MIT |
| Docs | This README plus `references/` |
| CI | Add a workflow in the consuming repo if you need one |
<!-- readme-gen:end:health -->

## Temperance

Read `references/temperance.md` when the host is Temperance Engine.

- Documents cluster stays deferred.
- `website-delivery/7-ship` already lists `readme`.
- Craft hooks in `optional/craft/` stay optional. Do not install them on Temperance.

## License

MIT. Copyright (c) 2026 Sheshiyer.

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=2,3&height=100&section=footer" width="100%" />
