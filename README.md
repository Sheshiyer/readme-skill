<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=2,3&height=200&text=readme&fontSize=60&fontAlignY=35&desc=Scan%20a%20repo.%20Write%20a%20README%20a%20stranger%20can%20trust.&descAlignY=55&fontColor=ffffff" width="100%" />

<!-- readme-gen:start:badges -->
[![Agent Skills](https://img.shields.io/badge/Agent_Skills-compatible-1b1b19?style=flat-square)](https://agentskills.io)
[![License: MIT](https://img.shields.io/github/license/Sheshiyer/readme-skill?style=flat-square)](LICENSE)
[![Version](https://img.shields.io/badge/version-2.0.0-3B82F6?style=flat-square)](CHANGELOG.md)
[![CI](https://img.shields.io/github/actions/workflow/status/Sheshiyer/readme-skill/ci.yml?style=flat-square)](https://github.com/Sheshiyer/readme-skill/actions)
![Stars](https://img.shields.io/github/stars/Sheshiyer/readme-skill?style=flat-square)
<!-- readme-gen:end:badges -->

<!-- readme-gen:start:tech-stack -->
<p align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,js,git&theme=dark" alt="Tech stack" />
</p>
<!-- readme-gen:end:tech-stack -->

</div>

<!-- readme-gen:start:hook -->
> Most README generators fill a form. This skill **scans the repository**, classifies it, and writes Markdown a stranger can trust. Visual chrome is optional. Invented stars, coverage, and features are not allowed.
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
One folder. Claude Code, Codex, Cursor, Grok, OpenCode, and Craft. Install with `npx skills add`.

</td>
<td width="50%" valign="top">

### Temperance spoke
Already routed from `citrinitas-build-documents` → `documents-orchestrator` → this skill. No new hook or organ.

</td>
</tr>
</table>
<!-- readme-gen:end:features -->

## Install

```bash
npx skills add Sheshiyer/readme-skill
```

The CLI asks which agents to wire. Copy works too. Keep `SKILL.md` at the skill root.

| Host | Path |
|---|---|
| Claude Code (project) | `.claude/skills/readme/` |
| Cursor / Codex / Grok | user skills dir, or Temperance spoke below |
| Temperance | `~/.agents/skill-clusters/skills/readme` (on demand, not a startup scan) |

## Usage

```
/readme                         # scan cwd, write README.md
/readme /path/to/repo           # scan another checkout
/readme --style terminal        # ASCII hero
/readme --style minimal         # title, hook, install, license
/readme --update                # merge marked sections
/readme --contributing          # also write CONTRIBUTING.md
/readme --badges for-the-badge  # override badge style
/readme --with-notebooklm       # optional briefing from Markdown sources
```

## How it works

```
Observe  node scripts/scan.mjs <root> --json
Think    classify personality (cli / web / api / library / agent-skill / …)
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

<!-- readme-gen:start:tree -->
```
readme-skill/
├── SKILL.md              # procedure
├── scripts/scan.mjs      # deterministic scan
├── scripts/lint-readme.mjs
├── references/           # loaded on demand
└── optional/craft/       # not Temperance hooks
```
<!-- readme-gen:end:tree -->

## Limits

Sibling document work stays on sibling spokes.

| Need | Spoke |
|---|---|
| Docs site | `mintlify` / `astro-wiki-publisher` |
| Changelog | `changelog-generator` |
| Notebook intelligence | `notebooklm` |
| Diagram GIF | `mermaid-to-gif` |
| Marketing PNG | `screenshots` |

This skill does not invent metrics, require GitHub auth, install Craft hooks on Temperance, or upload JSON to NotebookLM.

<!-- readme-gen:start:notebooklm-report -->
### NotebookLM check (2026-12-26)

CLI `notebooklm-py` 0.8.0 authenticated. A notebook titled **readme-skill v2 public sources** ingested `SKILL.md`, `README.md`, and `references/temperance.md` (all `ready`). A briefing-doc artifact completed and downloaded.

JSON upload (`package.json`) was rejected with HTTP 400. `generate report --wait` works. `generate mind-map --wait` is not a valid flag.

The briefing restated the six-phase flow, merge markers, and host install paths. It is a snapshot of the sources, not extra evidence.

<!-- readme-gen:start:notebooklm-mindmap -->
```mermaid
graph TD
  S[readme skill] --> P[Scan and write Markdown]
  S --> I[Install: npx skills add / copy]
  S --> A[Observe Think Plan Build Verify]
  S --> T[Temperance: documents spoke]
  S --> X[Limits: no invented metrics]
```
<!-- readme-gen:end:notebooklm-mindmap -->
<!-- readme-gen:end:notebooklm-report -->

<!-- readme-gen:start:notebooklm-metadata -->
- assets-dir: `.readme-notebooklm/` (gitignored)
- artifact: Executive Briefing: README Agent Skill
- generated-at: 2026-12-26
<!-- readme-gen:end:notebooklm-metadata -->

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
| CI | `.github/workflows/ci.yml` |
| License | MIT |
| Docs | This README, `CHANGELOG.md`, `references/` |
<!-- readme-gen:end:health -->

## Temperance

Read `references/temperance.md` when the host is Temperance Engine.

- Documents cluster stays deferred.
- `website-delivery/7-ship` already lists `readme`.
- Craft hooks in `optional/craft/` stay optional. Do not install them on Temperance.

## License

MIT. Copyright (c) 2026 Sheshiyer.

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=2,3&height=100&section=footer" width="100%" />
