# CLI flow

Live run against this repository at 3.0.0.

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
{
  "ok": true,
  "path": "README.md",
  "errors": [],
  "warnings": []
}

$ node --test scripts/scan.test.mjs
ok  4 tests
```

Full scan JSON: `scan.json`. Identity subset: `identity.json`. Linter: `lint.json`.
