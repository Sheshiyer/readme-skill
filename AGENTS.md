# Agent operating contract

Repository: `readme-skill`

This folder **is** the skill. The procedure lives in `SKILL.md`. Load `references/` only when that procedure says so.

<!-- temperance:project-rail:start -->
## Temperance project rail

This repository is registered with **Temperance Engine** as a project rail.
Host runtime (models, OmniRoute, OpenCode plugins) lives under `~/.temperance_engine`
and `~/.config/opencode`; this repo owns planning and acceptance.

| Concern | Authority |
|---|---|
| Models / failover / budgets | Host OmniRoute + temperance combos |
| Planning spine | `.planning/` (GSD) |
| Acceptance | `ISA.md` |
| Handoff (if present) | `.project/HANDOFF.md` |
| Parallel execute | owner-approved `temperance-batch` only |

A NEXT-WAVE file is a proposal. It is not dispatch approval. Do not run `temperance-batch` or fleet workers until the owner approves a claimed swarm receipt.

Manifest: `.temperance/project.json` (schema temperance.project.v1) — local, not committed.
<!-- temperance:project-rail:end -->

## Guardrails

- Do not add Temperance hooks from `optional/craft/`.
- Do not scan `~/.agents/skill-clusters/skills` at startup.
- Keep native session pools. Phloem only on an explicit user `/phloem`.
