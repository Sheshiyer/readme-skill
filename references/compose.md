# Compose a README

Include a section only when the scan justifies it. An empty section is worse than no section.

## Section order

1. Hero (Capsule Render or ASCII) — wrap in `<div align="center">`
2. Badge bar — status, then tech icons, then social proof if GitHub exists
3. Hook paragraph — 2–3 sentences. Why a stranger should care.
4. Features grid — only from real code. HTML two-column table is allowed.
5. Quick start — install commands the repo actually supports
6. Architecture — Mermaid when there are three or more source directories
7. Directory tree — short, emoji optional, no secrets
8. Health scorecard — from `health.*` booleans. Do not invent coverage percents.
9. Contributing — link `CONTRIBUTING.md` or a short section
10. License — the detected SPDX id
11. Footer — Capsule footer wave using the **same** `customColorList` as the hero

NotebookLM sections exist only when the user asked and the `notebooklm` spoke produced artifacts. Wrap them in `notebooklm-*` markers.

## Styles

- `modern` — Capsule waving hero, skillicons, shields `flat-square` unless the user picked another
- `terminal` — ASCII/box hero, few badges, no Capsule
- `minimal` — title, hook, install, license. No Capsule, no skillicons

Badge styles: `flat`, `flat-square` (default), `for-the-badge`, `plastic`. Store the choice in `.readme-gen.json`.

## Hero palettes

Capsule `customColorList` by personality:

- CLI: `0,1`
- Web: `6,11,20`
- Library / agent-skill: `2,3`
- API: `12,13,14`
- DevOps: `15,16`

URL-encode the project name and tagline. Keep `fontColor=ffffff`.

ASCII fallback: box-drawing characters. Do not `pip install` pyfiglet. If `figlet` or `pyfiglet` is already on PATH, you may use it.

## Badges

Row 1 — only what exists: workflow status, license, version from the scan. For an `agent-skill` personality, add an [Agent Skills](https://agentskills.io) compatible badge.

Row 2 — skillicons.dev slugs from `tech`, max 8.

Row 3 — GitHub stars/forks/issues only when `github` is set.

Do not emit more than a dozen meaningful badges.

For a skill repository, the first install line is `npx skills add {owner}/{repo}` when the origin is GitHub. Then show copy/symlink paths for hosts the scan cannot detect.

## Skillicons map

`ts` `js` `py` `rust` `go` `react` `vue` `svelte` `nextjs` `nodejs` `postgres` `redis` `mongodb` `docker` `tailwind` `prisma` `graphql`

## Health scorecard

Unicode bars from booleans. Example: CI present → `██████████ 100%`. Absent → `░░░░░░░░░░ 0%`. Never write a coverage number the scan did not supply.

## Quick start

Detect npm/yarn/pnpm/bun lockfiles, `pip`, `cargo`, `go`. Use `<details>` tabs only when two or more installers exist.

## Architecture

Mermaid `graph LR` from real directories and entrypoints. No fictional services.

## Monorepo

Root README gets a package table and an optional Mermaid dependency graph. Per-package READMEs only if the user asks.

## Voice

STE-flavored prose: short sentences, active voice, no synonym rotation for the same thing. The hook may be vivid. Do not use empty marketing adjectives.

## Limits

Say what this README (or this skill) will not do. Pull from real siblings: docs sites, changelogs, screenshots, GIFs, NotebookLM. A limits list from evidence beats a feature list from hope.

## CONTRIBUTING.md

Write it only with `--contributing` or an explicit ask. Keep it short: how to clone, test, and open a change.
