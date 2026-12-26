# Update mode

`--update` chooses merge or regenerate from evidence. Do not overwrite a hand-written README without saying so.

## Merge (default)

All of these must hold:

- Existing README has `<!-- readme-gen:` markers
- Top-level directory names are mostly the same
- Primary language and framework are unchanged
- The repo did not become (or stop being) a monorepo

Then:

1. Read the whole README
2. Replace only marked sections: `badges`, `tech-stack`, `architecture`, `health`, `tree`, `footer`, plus any `notebooklm-*` blocks you are authorized to refresh
3. Leave unmarked prose untouched
4. Add a new marked section only when the scan now justifies it
5. Update `lastGenerated` in `.readme-gen.json`

## Regenerate

Any one of these:

- Primary language changed
- Framework changed
- Flat repo became a monorepo, or the reverse
- More than half of the source directories were renamed
- No `readme-gen` markers (manual README or another tool)

Then:

1. Copy `README.md` to `README.old.md`
2. Tell the user what changed
3. Run the full Observe → Verify pipeline
4. Write a new README with markers

Do not regenerate when the user said "keep my intro" unless they also accept a backup.

## Markers

```html
<!-- readme-gen:start:badges -->
...
<!-- readme-gen:end:badges -->
```

Names: `hero`, `badges`, `tech-stack`, `hook`, `features`, `quick-start`, `architecture`, `tree`, `health`, `footer`, `notebooklm-report`, `notebooklm-mindmap`, `notebooklm-table`, `notebooklm-metadata`.

Unmarked sections are user-owned. Merge never edits them.

## Config

`.readme-gen.json` is optional. Create it on first successful write:

```json
{
  "badgeStyle": "flat-square",
  "style": "modern",
  "lastGenerated": "2026-12-26T00:00:00Z"
}
```
