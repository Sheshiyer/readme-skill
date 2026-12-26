# Temperance and organ wiring

This skill is already a documents spoke. Do not add a hub, hook, organ, or startup scan.

## Entry

1. Hot discovery: `citrinitas-build-documents` (`~/.agents/skills/citrinitas-build-documents`)
2. Cluster router: `documents-orchestrator` (load on demand)
3. Shared rule: `documents-core` — README is **editable Markdown**
4. This spoke: `~/.agents/skill-clusters/skills/readme/SKILL.md`

The documents cluster stays **deferred**. Hands resolves this spoke by reading the indexed path. Do not run `tier.mjs --activate documents` just to write a README.

Standalone clone: `https://github.com/Sheshiyer/readme-skill` (this repository).

## Alchemy

| Phase | This skill |
|---|---|
| Observe (Nigredo) | `scripts/scan.mjs` |
| Think (Albedo) | personality + missing facts |
| Plan (Citrinitas) | at most three picker questions |
| Build (Citrinitas) | write Markdown with markers |
| Verify (Rubedo) | `scripts/lint-readme.mjs` |
| Learn (Rubedo) | Nutrix session-end metadata only |

## Organs

- **Vestibule** — orients the current project. This skill is not a startup card.
- **PromptProcessing** — one Alchemy receipt. No extra README line unless the task is already a README.
- **Nutrix** — may record that a README was written. Not acceptance.
- **Adytum** — on demand. Do not open it for a README.
- **Auspex, Circulator, Praeceptor** — stay unloaded.

Hindsight is cited recall on demand. Unavailable is not empty memory. Do not write it.

## Workflows

`website-delivery/7-ship` already lists `readme` next to `documents-orchestrator`, `growth-seo-orchestrator`, `quality-eval-orchestrator`, and `screenshots`.

On that stage: refresh the public README if the scan shows drift, then stop. SEO and QA stay on their orchestrators. Screenshots stay on `screenshots`.

Other delivery workflows do not auto-load this spoke. Name `/readme` or ask for a README.

## Siblings

| Need | Spoke |
|---|---|
| Docs site | `mintlify` / `astro-wiki-publisher` |
| Changelog | `changelog-generator` |
| Notebook intelligence | `notebooklm` |
| Diagram GIF | `mermaid-to-gif` |
| Marketing PNG | `screenshots` |
| Office files | `documents` |

## Authority

- ISA accepts public copy when `ISA.md` exists.
- GSD owns `.planning/`. NEXT-WAVE is a proposal, not fleet approval.
- Native session pool stays. Phloem only on an explicit user `/phloem`.
- Do not install `optional/craft/` hooks on Temperance.

## Pin

`PIN` records `Sheshiyer/readme-skill` plus the git commit of this version. skill-clusters copies that pin next to the spoke.
