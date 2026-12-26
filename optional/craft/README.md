# Optional Craft hooks

These files belonged to the v1 Craft Agent drop. They are **not** part of the Temperance runtime.

- `hooks.json` — Craft `PostToolUse` push counter and Monday cron prompt
- `readme-push-counter.sh` — counts `git push` in Craft sessions

Do not copy them into `~/.temperance_engine`, host `hooks.json`, or Vestibule. Temperance already has Vestibule, PromptProcessing, and Nutrix. README freshness is an on-demand `/readme --update`, not a new hook.

Use these files only in a Craft workspace that already owns its own hook file, and only after the owner asks.
