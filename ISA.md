# ISA — readme-skill

## Outcome

A stranger can install this folder as an Agent Skill and produce a truthful `README.md` from a local repo scan. The skill does not require a particular runtime or orchestrator.

## Acceptance

- `SKILL.md` names `readme`.
- `node scripts/scan.mjs . --json` exits 0 and reports `personality: agent-skill`, `license: MIT`.
- `node scripts/lint-readme.mjs README.md` exits 0.
- `node --test scripts/scan.test.mjs` exits 0.
- Public files do not contain local filesystem paths or session instructions.

## Holds

- Do not invent metrics, stars, coverage, or features.
- Skip `optional/craft/` unless the host is Craft and the user asked for those hooks.
- Do not commit, push, or publish a generated README unless the owner asked.
