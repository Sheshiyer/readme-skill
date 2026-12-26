# NotebookLM (optional)

Use the `notebooklm` spoke only when the user asked (`--with-notebooklm` or an explicit NotebookLM request). The CLI on this host is `notebooklm` (`notebooklm-py`). Confirm auth with `notebooklm list --json` before creating anything.

## What worked on 2026-12-26 (CLI 0.8.0)

- `notebooklm create "title" --use --json` — creates and selects a notebook
- `notebooklm source add ./SKILL.md` — Markdown files reach `status: ready`
- `notebooklm source add ./README.md` — same
- `notebooklm generate report --format briefing-doc --wait --timeout 240 --json` — completes
- `notebooklm download report <path> --force --json` — writes Markdown

## What failed

- `notebooklm source add ./package.json` — HTTP 400, file type unsupported. Do not upload JSON, lockfiles, or binaries.
- `notebooklm generate mind-map --wait` — no such option. `notebooklm generate mind-map --json` returns the tree when complete. Do not pass `--wait`.

## Procedure

1. Create a notebook for this repo. Do not reuse unrelated notebooks.
2. Add only **public** files: `README.md`, `SKILL.md`, other Markdown the user named. Never `.env`, `AGENTS.md` internals, `.planning/`, credentials, or operator docs.
3. Wait until every source is `ready`. Delete failed sources.
4. Generate `report` (briefing-doc). Optional: mind-map, data-table.
5. Download into `.readme-notebooklm/` (gitignored). Quote a short snapshot in the README. Do not paste the whole briefing.
6. Wrap README blocks in `notebooklm-report` / `notebooklm-mindmap` / `notebooklm-metadata` markers.

## README snapshot rules

- Stay faithful to the downloaded artifact.
- Drop marketing inflation the briefing added.
- Record notebook title, artifact type, and date in `notebooklm-metadata`.
- Do not publish notebook IDs, profile paths, or Google account details.
