---
name: readme
description: Scan a repository and write or update a truthful README.md. Use when the user asks for a README, Markdown landing docs, badges, an architecture overview, or CONTRIBUTING.md.
version: "3.0.0"
license: MIT
---

# readme

Scan the repository. Classify it. Write a README a stranger can trust.

The README is **editable Markdown**. Badge images and Capsule Render SVGs are optional chrome. Keep the Markdown as the source.

This folder is a standalone Agent Skill. It does not require a particular runtime or orchestrator.

## Install

```bash
npx skills add Sheshiyer/readme-skill
```

Copy the folder into the host skills directory if the CLI is unavailable. Keep `SKILL.md` at the skill root.

## When to use

- The user asks for a README or a Markdown project landing page.
- An existing README is stale after a real code change.
- The user also wants `CONTRIBUTING.md`.

## When not to use

- A documentation website
- Release notes from git history
- Screenshots or animated diagrams
- A notebook or briefing, unless the user asked — then read `references/notebooklm.md`

## Steps

### 1. Scan

From this skill directory:

```bash
node scripts/scan.mjs "<repo-root>" --json
```

Read the JSON. Skip `node_modules`, `.git`, build outputs, and secret files. Do not open `.env`, credential files, or private keys.

If `scripts/scan.mjs` is missing, collect the same fields with file reads. Match `references/scan.md`. Do not invent values.

### 2. Classify

Pick one personality from the scan: `cli`, `web`, `api`, `library`, `devops`, `ml`, `monorepo`, `agent-skill`, `other`.

`agent-skill` wins when a root `SKILL.md` exists.

Record license, version, and GitHub owner/repo only when the origin remote is GitHub.

### 3. Ask

Ask at most three questions. Skip the interview when `--update` merge is valid or the user already answered.

Typical blockers: tagline, audience, install command, whether to write `CONTRIBUTING.md`.

Read `references/compose.md` for section order and visual components.

### 4. Write

Default path: `<repo-root>/README.md`.

Styles: `modern` (default), `terminal`, `minimal`. Badge style from `.readme-gen.json` or `--badges`.

Write only sections the scan supports. Do not invent features, stars, coverage, or versions.

Wrap generated sections in `<!-- readme-gen:start:NAME -->` markers. See `references/update-mode.md`.

If `--update` and markers exist, merge. If a major refactor is detected, copy `README.md` to `README.old.md` and tell the user before regenerating.

GitHub is optional. If there is no GitHub remote, skip GitHub badges and contributor stats. Do not require GitHub authentication.

Follow `references/safety.md` for secrets, local paths, and honesty.

### 5. Check

```bash
node scripts/lint-readme.mjs "<repo-root>/README.md"
```

Fix every error. Re-run. Do not claim done while the linter fails.

Do not commit, push, or publish unless the user asked.

## Config

Optional `<repo-root>/.readme-gen.json`:

```json
{
  "badgeStyle": "flat-square",
  "style": "modern",
  "lastGenerated": "2026-12-27T00:00:00Z"
}
```

## Invocation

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

## Load on demand

| File | When |
|---|---|
| `references/scan.md` | Scan script missing or a field is unclear |
| `references/compose.md` | Writing sections, badges, diagrams, styles |
| `references/update-mode.md` | Existing README or `--update` |
| `references/safety.md` | Secrets, paths, public-copy fence |
| `references/notebooklm.md` | User asked for NotebookLM |

`optional/craft/` is a leftover from an older Craft Agent drop. Skip it unless the host is Craft and the user asked for those hooks.
