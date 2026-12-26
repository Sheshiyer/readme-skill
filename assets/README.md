# Product pack

Local evidence that `readme-skill` 3.0.0 works. This folder is part of the
public skill. Large binaries stay on the GitHub release.

## Layout

| Path | What it is | In git |
|---|---|---|
| `cli/` | Live `scan.mjs`, lint, and test output | yes |
| `graphics/*.svg` | Constellation cards for scan, pipeline, install | yes |
| `graphics/*.png` | Raster of those cards | yes |
| `graphics/still-*.jpg` | Frames from the 24s product session | yes |
| `graphics/still-*.png` | Full-resolution stills | release |
| `graphics/contact-sheet.jpg` | Four stills on one sheet | yes |
| `audio/*.mp3` | Distinct stems plus mix | yes |
| `audio/*.wav` | Lossless stems | release |
| `film/readme-skill-v3.mp4` | 24s 1920×1080 60fps product session | release |
| `notebooklm/briefing.md` | NotebookLM report from public Markdown | yes |
| `notebooklm/mind-map.json` | NotebookLM mind map | yes |
| `notebooklm/infographic.jpg` | NotebookLM workflow diagram | yes |
| `notebooklm/infographic.png` | Full-resolution infographic | release |
| `notebooklm/audio-brief.mp3` | 1:25 NotebookLM brief | yes |
| `notebooklm/video-explainer.mp4` | 7:20 NotebookLM explainer | release |
| `notebooklm/video-poster.jpg` | Poster frame | yes |

## CLI

```bash
node scripts/scan.mjs . --json
node scripts/lint-readme.mjs README.md
node --test scripts/scan.test.mjs
```

Identity from this checkout:

```json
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
```

Transcript: `cli/transcript.md`.

## Graphics

Constellation ink `#00272B`, substrate `#012F34`, signal `#E0FF4F`.

1. `01-scan` — `scan.mjs` JSON identity
2. `02-pipeline` — Scan → Class → Ask → Write → Check
3. `03-install` — `npx skills add Sheshiyer/readme-skill`

Stills from the Remotion product session (`ReadmeSkillExplainer`, 1440 frames):

- `still-scan.jpg` — JSON identity in the editor
- `still-readme.jpg` — README being written
- `still-tree.jpg` — skill folder tree
- `still-install.jpg` — install command

## Audio

| Stem | Role |
|---|---|
| `01-bed` | low constellation bed |
| `02-keys` | editor keystrokes |
| `03-ticks` | clock |
| `04-whoosh` | camera move |
| `05-chime` | settle |
| `mix` | combined 24s bed |

Play locally: `afplay assets/audio/mix.mp3`.

## Film

`film/readme-skill-v3.mp4` is one IDE session. Camera is the cut. Procedure on
screen is Scan / Class / Ask / Write / Check. Install line is
`npx skills add Sheshiyer/readme-skill`.

On GitHub: the `v3.0.0` release asset.

## NotebookLM

Optional. Public Markdown only (`SKILL.md`, `README.md`, `references/*.md`,
`CHANGELOG.md`). No JSON, lockfiles, or operator docs.

- Report: `briefing.md`
- Mind map: `mind-map.json`
- Infographic: `infographic.jpg`
- Audio brief and video explainer download into this folder when generated

Do not publish notebook IDs or account details.
