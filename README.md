<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=2,3&height=200&text=readme&fontSize=60&fontAlignY=35&desc=Scan%20a%20repo.%20Write%20a%20README%20a%20stranger%20can%20trust.&descAlignY=55&fontColor=ffffff" width="100%" />

<!-- readme-gen:start:badges -->
[![Agent Skills](https://img.shields.io/badge/Agent_Skills-compatible-1b1b19?style=flat-square)](https://agentskills.io)
[![License: MIT](https://img.shields.io/github/license/Sheshiyer/readme-skill?style=flat-square)](LICENSE)
[![Version](https://img.shields.io/badge/version-3.0.0-3B82F6?style=flat-square)](CHANGELOG.md)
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

### Honest
Write only what the scan supports. GitHub badges appear only when origin is GitHub. No invented metrics.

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
| Other Agent Skills hosts | the user skills directory for that host |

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
Scan   node scripts/scan.mjs <root> --json
Class  personality (cli / web / api / library / agent-skill / …)
Ask    at most three questions, or none on a valid merge
Write  Markdown with markers; GitHub badges only if origin is GitHub
Check  node scripts/lint-readme.mjs README.md
```

<p align="center">
  <img src="assets/graphics/02-pipeline.png" alt="Scan, Class, Ask, Write, Check" width="720" />
</p>

<!-- readme-gen:start:architecture -->
```mermaid
graph LR
  A[scan.mjs] --> B[classify]
  B --> C[README.md]
  C --> D[lint-readme.mjs]
```
<!-- readme-gen:end:architecture -->

<!-- readme-gen:start:tree -->
```
readme-skill/
├── SKILL.md
├── scripts/scan.mjs
├── scripts/lint-readme.mjs
├── references/
├── assets/
└── optional/craft/
```
<!-- readme-gen:end:tree -->

## See it work

One workspace. The camera is the cut.

<p align="center">
  <img src="assets/graphics/still-scan.jpg" alt="scan.mjs JSON identity for readme-skill 3.0.0" width="48%" />
  <img src="assets/graphics/still-readme.jpg" alt="README.md written in the product session" width="48%" />
</p>
<p align="center">
  <img src="assets/graphics/still-tree.jpg" alt="readme-skill file tree" width="48%" />
  <img src="assets/graphics/still-install.jpg" alt="npx skills add Sheshiyer/readme-skill" width="48%" />
</p>

![scan.mjs identity](assets/graphics/01-scan.png)

![npx skills add Sheshiyer/readme-skill](assets/graphics/03-install.png)

Live CLI on this repo (`assets/cli/`):

```text
$ node scripts/scan.mjs . --json
{
  "name": "readme-skill",
  "version": "3.0.0",
  "personality": "agent-skill",
  "license": "MIT",
  "github": "Sheshiyer/readme-skill",
  "skill": true,
  "ci": true,
  "tests": true
}

$ node scripts/lint-readme.mjs README.md --json
{ "ok": true, "errors": [], "warnings": [] }

$ node --test scripts/scan.test.mjs
ok  4 tests
```

Audio stems for the 24s session (`assets/audio/`):

| Stem | Role |
|---|---|
| [01-bed.mp3](assets/audio/01-bed.mp3) | low constellation bed |
| [02-keys.mp3](assets/audio/02-keys.mp3) | editor keystrokes |
| [03-ticks.mp3](assets/audio/03-ticks.mp3) | clock |
| [04-whoosh.mp3](assets/audio/04-whoosh.mp3) | camera move |
| [05-chime.mp3](assets/audio/05-chime.mp3) | settle |
| [mix.mp3](assets/audio/mix.mp3) | combined bed |

24s product film (1920×1080, 60fps) and lossless WAV stems ship on the [v3.0.0 release](https://github.com/Sheshiyer/readme-skill/releases/tag/v3.0.0). Pack index: [`assets/README.md`](assets/README.md).

<!-- readme-gen:start:notebooklm-report -->
Standalone Agent Skill. Install with `npx skills add Sheshiyer/readme-skill`. Scan the repo, classify personality, ask at most three questions, write merge-safe Markdown, lint. Never invent metrics. Optional NotebookLM uses public Markdown only.
<!-- readme-gen:end:notebooklm-report -->

<!-- readme-gen:start:notebooklm-metadata -->
NotebookLM snapshot · report + mind map + infographic + brief audio + explainer video · 2026-12-27 · public Markdown sources
<!-- readme-gen:end:notebooklm-metadata -->

<p align="center">
  <img src="assets/notebooklm/infographic.jpg" alt="NotebookLM workflow infographic for the README Agent Skill" width="720" />
</p>

[1:25 audio brief](assets/notebooklm/audio-brief.mp3) from the same public Markdown. NotebookLM explainer video (7:20, 1280×720) ships on the [v3.0.0 release](https://github.com/Sheshiyer/readme-skill/releases/tag/v3.0.0).

<p align="center">
  <img src="assets/notebooklm/video-poster.jpg" alt="NotebookLM explainer poster" width="720" />
</p>

## Limits

This skill writes `README.md`. It does not build a docs site, a changelog from git history, screenshots, or a notebook unless the user asked.

It does not invent metrics, require GitHub auth, or upload JSON to NotebookLM.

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
| Docs | This README, `CHANGELOG.md`, `references/`, `assets/` |
<!-- readme-gen:end:health -->

## License

MIT. Copyright (c) 2026 Sheshiyer.

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=2,3&height=100&section=footer" width="100%" />
