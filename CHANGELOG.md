# Changelog

## 2.0.0 — 2026-12-26

- Compact Agent Skill: `SKILL.md` plus on-demand `references/` and deterministic `scripts/scan.mjs` / `scripts/lint-readme.mjs`.
- Temperance documents spoke path. No new hook or organ. Craft hooks moved to `optional/craft/`.
- GitHub optional. No Craft `alwaysAllow`. No hardcoded local paths.
- `npx skills add Sheshiyer/readme-skill` install.
- CI workflow runs scan, README lint, and `node --test`.
- NotebookLM is optional. Markdown sources work. JSON uploads are rejected. `generate report --wait` works. `generate mind-map --wait` does not exist.

## 1.0.0 — 2026-02-20

- Initial Craft Agent / Claude Code skill (visual README generator).
