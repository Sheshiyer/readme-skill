---
name: readme
description: "Write or update a repository README.md from a local scan, with optional visual badges, architecture diagrams, and merge markers. USE WHEN the user asks for a README, project landing docs, visual repo storytelling, badges, architecture overview, or CONTRIBUTING.md in markdown."
version: "2.0.0"
license: MIT
metadata:
  cluster: documents
  alchemy: citrinitas
  phase: build
  origin: authored
  originSource: thoughtseed
---

# README — visual repo landing page

Scan the repository. Classify it. Write a README that a stranger can trust in ten seconds.

The README is **editable Markdown**. Hosted badge images and Capsule Render SVGs are derived renders. Keep the Markdown as the source.

This skill is a **documents spoke**. In Temperance, enter through `citrinitas-build-documents` or `documents-orchestrator`. Load this file on demand. Do not add a hook, organ, or resident process.

## When to use

- The user asks for a README, landing docs, badges, or a repo architecture overview in Markdown.
- A delivery workflow reaches ship hygiene (`website-delivery/7-ship`).
- An existing README is stale after a real code change.

## When not to use

- Docs site → `mintlify` or `astro-wiki-publisher`
- Release notes from git history → `changelog-generator`
- PNG screenshots → `screenshots`
- Mermaid GIF → `mermaid-to-gif`
- NotebookLM assets → `notebooklm` (only if the user asked). Read `references/notebooklm.md`. Markdown sources work. JSON uploads are rejected.

## Hosts

Works as a standalone Agent Skill on Claude Code, Codex, Cursor, Grok, OpenCode, and Craft.

Install from GitHub with the skills CLI (same pattern as other public skills):

```bash
npx skills add Sheshiyer/readme-skill
```

Temperance: documents cluster spoke. Discovery hub is `citrinitas-build-documents`. The documents cluster stays deferred. Do not enumerate this spoke at startup.

Craft-only freshness hooks live in `optional/craft/`. Do not install them on Temperance.

## Procedure

Alchemy names: Observe, Think, Plan, Build, Verify. Vestibule orients. PromptProcessing keeps the task. ISA accepts public copy. Nutrix records session-end metadata only. Do not write Hindsight.

### 1. Observe — scan

From this skill directory:

```bash
node scripts/scan.mjs "<repo-root>" --json
```

Read the JSON. Do not scan `node_modules`, `.git`, build outputs, or secret files. Do not read `.env`, Keychain, credentials, or private tabs.

If `scripts/scan.mjs` is missing, collect the same fields with Read/Glob/Grep. Match `references/scan.md`.

### 2. Think — classify

Pick one personality from the scan: `cli`, `web`, `api`, `library`, `devops`, `ml`, `monorepo`, `agent-skill`, `other`.

Record license, version, and GitHub owner/repo only when the origin remote is GitHub. Note whether this is a Temperance-registered project (`.planning/`, `ISA.md`, `AGENTS.md`).

### 3. Plan — ask only what blocks writing

Ask at most three questions. Use the host picker when one exists. Skip the interview when `--update` merge is valid or the user already answered.

Typical blockers: tagline, audience, install command, whether to write `CONTRIBUTING.md`.

Read `references/compose.md` for section order and visual components.

### 4. Build — write Markdown

Default path: `<repo-root>/README.md`.

Styles: `modern` (default), `terminal`, `minimal`. Badge style from `.readme-gen.json` or `--badges`.

Write only sections the scan supports. Do not invent features, stars, coverage, or versions.

Wrap generated sections in `<!-- readme-gen:start:NAME -->` markers. See `references/update-mode.md`.

If `--update` and markers exist, merge. If a major refactor is detected, back up to `README.old.md` and tell the user before regenerate.

GitHub is optional. If there is no GitHub remote, skip GitHub badges and contributor stats. Do not require GitHub authentication.

For Thoughtseed, Temperance, Cambium, or Hermes public READMEs, follow `references/safety.md`. Product names are allowed. Operator internals are not.

### 5. Verify

```bash
node scripts/lint-readme.mjs "<repo-root>/README.md"
```

Fix every error. Re-run. Do not claim done while the linter fails.

Do not commit, push, or publish unless the user asked.

### 6. Learn

Do not write memory. If Nutrix runs at session end, it may record that a README was written. That is not acceptance.

## Config

Optional `<repo-root>/.readme-gen.json`:

```json
{
  "badgeStyle": "flat-square",
  "style": "modern",
  "lastGenerated": "2026-12-26T00:00:00Z"
}
```

## Authority

- ISA owns public-copy acceptance when `ISA.md` exists.
- GSD owns the plan when `.planning/` exists. A NEXT-WAVE file is a proposal. It is not dispatch approval.
- This skill does not choose a model pool and does not call Phloem.

## Load on demand

| File | When |
|---|---|
| `references/scan.md` | Scan script missing or a field is unclear |
| `references/compose.md` | Writing sections, badges, diagrams, styles |
| `references/update-mode.md` | Existing README or `--update` |
| `references/temperance.md` | Temperance, organs, or workflow routing |
| `references/safety.md` | Secrets, internals, public-copy fence |
| `references/notebooklm.md` | User asked for NotebookLM; CLI flags and upload limits |
