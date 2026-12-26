# ISA — readme-skill

## Outcome

A stranger can install this folder as an Agent Skill and produce a truthful `README.md` from a local repo scan. Temperance already routes the same files as the documents `readme` spoke.

## Acceptance

- `SKILL.md` names `readme` and does not require Craft-only tools.
- `node scripts/scan.mjs . --json` exits 0 and reports `personality: agent-skill`, `license: MIT`.
- `node scripts/lint-readme.mjs README.md` exits 0.
- `node --test scripts/scan.test.mjs` exits 0.
- skill-clusters spoke at `~/.agents/skill-clusters/skills/readme` matches this `SKILL.md`.
- `website-delivery/7-ship` still lists `readme`.
- No new Temperance hook, organ, or startup scan.

## Holds

- Do not activate the whole documents cluster to use this spoke.
- Do not install `optional/craft/` hooks on Temperance.
- Do not commit, push, or publish a generated README unless the owner asked.
