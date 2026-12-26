# Scan fields

`scripts/scan.mjs` emits JSON. If the script is missing, collect the same fields and do not invent values.

## Identity

- `name`, `description`, `version` from `package.json`, `Cargo.toml`, `pyproject.toml`, `go.mod`, or the directory name
- `license` from the manifest or `LICENSE*` (SPDX when possible)
- `github.owner` / `github.repo` only from `git remote get-url origin` when the host is GitHub
- `git.latestTag`, `git.headDate` when git is present

## Tech

- `languages` — file counts by extension. Ignore `node_modules`, build outputs, and VCS dirs.
- `tech` — dependencies and filenames only. Map to skillicons slugs later. Do not guess unused stacks.

## Health

- `ci.workflows` — names under `.github/workflows/`
- `tests.present` — test dirs or `*.test.*` / `*.spec.*`
- `health.types` — TypeScript config or dependency
- `health.lint` — eslint/prettier config or dependency
- `docs.*` — README, CONTRIBUTING, CHANGELOG, CODE_OF_CONDUCT, `.env.example`

## Structure

- `structure.srcDirs`, `bin`, `monorepo`, `packages`
- `structure.skill` — root `SKILL.md`
- `releaseDocs` — changelog / release-checklist paths that exist
- `funding` — `.github/FUNDING.yml`

## Temperance

- `temperance.planning` — `.planning/`
- `temperance.isa` — `ISA.md`
- `temperance.agents` — `AGENTS.md`
- `temperance.handoff` — `.project/HANDOFF.md`
- `temperance.projectMd` — `.planning/PROJECT.md` or `PROJECT.md`

Use these as context for the README. Do not dump organ names, local ports, or host paths into the public file.

## Personality

One of: `cli`, `web`, `api`, `library`, `devops`, `ml`, `monorepo`, `agent-skill`, `other`.

`agent-skill` wins when a root `SKILL.md` exists.

## Forbidden reads

Do not open `.env`, `credentials.json`, private keys, Keychain items, or files named in `SECRET_NAMES` inside `scan.mjs`.
