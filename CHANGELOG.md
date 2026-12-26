# Changelog

## 3.0.0 — 2026-12-27

- Standalone Agent Skill. Procedure is scan → classify → ask → write → check.
- Public `SKILL.md` and README describe the skill only. Host routing stays in the host digest.
- Product pack under `assets/`: CLI evidence, constellation graphics, audio stems, NotebookLM snapshot. Film and lossless audio ship on the GitHub release.
- NotebookLM remains optional. Markdown sources only.

## 2.0.0 — 2026-12-26

- Compact Agent Skill: `SKILL.md` plus on-demand `references/` and deterministic `scripts/scan.mjs` / `scripts/lint-readme.mjs`.
- GitHub optional. Craft hooks moved to `optional/craft/`.
- `npx skills add Sheshiyer/readme-skill` install.
- CI workflow runs scan, README lint, and `node --test`.

## 1.0.0 — 2026-02-20

- Initial Craft Agent / Claude Code skill (visual README generator).
