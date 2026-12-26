# NotebookLM (optional)

Use NotebookLM only when the user asked (`--with-notebooklm` or an explicit NotebookLM request).

The usual CLI is `notebooklm` (`notebooklm-py`). Confirm auth with `notebooklm list --json` before creating anything.

## Sources

Add only **public** Markdown the user named: `README.md`, `SKILL.md`, other docs.

Do not upload JSON, lockfiles, binaries, `.env`, credentials, or operator docs.

Wait until every source is `ready`. Delete failed sources.

## Generate

1. Create a notebook for this repo. Do not reuse unrelated notebooks.
2. Add the allowed sources.
3. Generate `report` (briefing-doc) with `--wait`.
4. Optional: mind-map. Do not pass `--wait` to mind-map unless the installed CLI documents it.
5. Download into `.readme-notebooklm/` (gitignored). Quote a short snapshot in the README. Do not paste the whole briefing.
6. Wrap README blocks in `notebooklm-report` / `notebooklm-mindmap` / `notebooklm-metadata` markers.

## README snapshot rules

- Stay faithful to the downloaded artifact.
- Drop marketing inflation the briefing added.
- Record notebook title, artifact type, and date in `notebooklm-metadata`.
- Do not publish notebook IDs, profile paths, or account details.
