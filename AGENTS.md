# Agent operating contract

Repository: `readme-skill`

The published skill is `SKILL.md`. It does not require a particular runtime.
This file is the contract for **this repository** as a local project.

The procedure lives in `SKILL.md`. Load `references/` only when that procedure says so.

<!-- temperance:project-rail:start -->
## Project rail

This repository owns planning and acceptance. Host runtime lives on the machine that opened it.

| Concern | Authority |
|---|---|
| Planning spine | `.planning/` when present |
| Acceptance | `ISA.md` |
| Handoff | `.project/HANDOFF.md` when present |

A NEXT-WAVE file is a proposal. It is not dispatch approval.
Manifest: `.temperance/project.json` — local, not committed.
<!-- temperance:project-rail:end -->

## Guardrails

- Skip `optional/craft/` unless the host is Craft and the user asked.
- Do not invent metrics.
- Do not commit, push, or publish unless the owner asked.
