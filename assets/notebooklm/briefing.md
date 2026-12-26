# Mastering the Standalone README Agent Skill (`Sheshiyer/readme-skill`)

The `Sheshiyer/readme-skill` repository provides a host-agnostic, standalone Agent Skill designed to analyze software repositories and generate truthful, production-ready, editable Markdown documentation. Unlike conventional template generators or static scaffolding tools that rely on manual form filling, this skill autonomously scans the repository filesystem, classifies project architectures, conducts minimal targeted developer interviews, writes merge-safe Markdown, and validates all generated output against automated linter constraints. It operates as an independent skill package across diverse developer environments without requiring specialized orchestrators or inventing ungrounded metrics. By strictly grounding every document section in physical source evidence, the skill guarantees that any developer or external contributor receives a clear, honest, and reliable project landing page.

---

## 1. Skill Overview & Quick Installation

### 1.1 Core Purpose and Design Philosophy
Traditional README generation tools often rely on static form inputs or generic prompt templates that fail to capture the actual state of a codebase. In contrast, `Sheshiyer/readme-skill` acts as a repository-aware agent skill that extracts structural and technical facts directly from project manifests, source directories, and git metadata.

The skill operates on several foundational design principles:
*   **Absolute Grounding and Honesty:** The skill never invents artificial star counts, test coverage percentages, supported features, or package versions. If a metric or workflow is not explicitly backed by codebase artifacts or configuration manifests, it is excluded from the final documentation.
*   **Merge Safety and Custom Text Preservation:** Rather than overwriting existing documentation indiscriminately, the skill uses explicit HTML comment markers to demarcate generated blocks. Manual prose provided by human developers is preserved across updates.
*   **Host-Agnostic Portability:** Built as a self-contained skill folder, it integrates seamlessly across major developer tools—including Claude Code, Codex, Cursor, Grok, OpenCode, and Craft—without locking the workflow into a single vendor ecosystem.
*   **Markdown Primacy:** Visual elements such as status badges and Capsule Render SVGs serve strictly as decorative chrome. The primary source of truth remains clean, human-readable, standard Markdown text.

### 1.2 Installation and Directory Layout
Installing the skill into a workspace or global developer tool environment is accomplished primarily via the standard package CLI command:

```bash
npx skills add Sheshiyer/readme-skill
```

When executing this installer command, the interactive CLI prompts the user to select which specific agent hosts to wire into the local setup. If the CLI installer is unavailable in a target environment, the skill folder can be installed manually by copying the directory into the host's designated user skills path, ensuring that `SKILL.md` remains located at the root of the skill folder.

| Host Environment | Target Installation Path |
| --- | --- |
| Claude Code (Project Scope) | `.claude/skills/readme/` |
| Other Agent Skills Hosts | The user skills directory for that host |

The skill directory is structured into core entrypoints, reference documentation, and optional integration hooks:

*   `SKILL.md`: The primary skill manifest containing operational instructions, invocation triggers, safety rules, and workflow steps.
*   `scripts/scan.mjs`: A deterministic Node.js script that scans the target repository root and outputs a JSON analysis of the project.
*   `scripts/lint-readme.mjs`: A strict linter utility that verifies syntax, structural markers, and security compliance of the generated `README.md`.
*   `references/`: On-demand guidance modules loaded during execution (`scan.md`, `compose.md`, `update-mode.md`, `safety.md`, and `notebooklm.md`).
*   `optional/craft/`: Legacy integration hooks retained for backwards compatibility with Craft Agent hosts.

---

## 2. The Five-Step Execution Pipeline

### 2.1 Step 1: Local Scanning & Security Fencing
Execution begins by running the deterministic scanner script against the target project directory:

```bash
node scripts/scan.mjs "<repo-root>" --json
```

The script performs a thorough inspection of the repository to build a comprehensive JSON metadata payload covering core operational domains:
*   **Identity Metadata:** Extracts project name, description, version, and SPDX license IDs from primary configuration manifests (`package.json`, `Cargo.toml`, `pyproject.toml`, `go.mod`, or root directory names). If the repository uses git and points to a GitHub origin remote (`git remote get-url origin`), it extracts the GitHub owner, repository name, latest git tag, and head commit date.
*   **Tech Stack Metadata:** Counts source code files by extension across non-ignored directories to identify active programming languages. Dependencies mapped from manifests are compiled to match valid icon identifiers.
*   **Health and Structure Metadata:** Checks for continuous integration configurations under `.github/workflows/`, locates test frameworks or test files matching `*.test.*` and `*.spec.*` patterns, checks for TypeScript or linter configurations, maps top-level source directories, identifies entrypoints, and flags monorepo structures.
*   **Project File Signals:** Checks specifically for `.planning/`, `ISA.md`, `AGENTS.md`, and `.project/HANDOFF.md` to confirm the presence of local project plans or acceptance files. The scanner notes these detectors as structural evidence of project planning without dumping their contents into `README.md`.

To protect user privacy and sensitive system assets, strict security fencing is enforced during the scan phase:
*   **Forbidden Directories and Files:** The scanner strictly skips `node_modules`, `.git`, build output folders, `.env` files, `credentials.json`, private key files, and any filenames listed in `SECRET_NAMES`.
*   **Manual Fallback Rules:** If `scripts/scan.mjs` is missing or fails to execute, the agent manually collects identical metadata fields using basic file inspection rules outlined in `references/scan.md` without inventing values.

### 2.2 Step 2: Repository Personality Classification
Once the repository scan JSON is generated, the agent classifies the project into exactly one architectural personality. This classification determines the visual palette, structural emphasis, and badge layout of the generated README.

The available repository personalities include:
1.  `cli`: Command-line tools, utilities, and binary applications.
2.  `web`: Frontend applications, web servers, and user interface frameworks.
3.  `api`: Backend service endpoints, REST/gRPC interfaces, and server components.
4.  `library`: Software development kits, published packages, and code modules.
5.  `devops`: Infrastructure configurations, container setups, and CI/CD tooling.
6.  `ml`: Machine learning pipelines, model repositories, and data science projects.
7.  `monorepo`: Multi-package workspaces housing nested modules or applications.
8.  `agent-skill`: Custom tools and skill modules built for agentic execution frameworks.
9.  `other`: Generic codebases that do not strongly match specific categories.

**Priority Rule Hierarchy:** If multiple architectural signals coexist (for example, a web application that includes CLI utilities), specific overrides take precedence. Most notably, if a root `SKILL.md` file is present in the repository, the project is classified as an `agent-skill` regardless of lower-level code files.

The assigned personality directly dictates the visual theme used for Capsule Render headers and footers by selecting designated color palette pairs (`customColorList`):
*   `cli`: `0,1`
*   `web`: `6,11,20`
*   `library` / `agent-skill`: `2,3`
*   `api`: `12,13,14`
*   `devops`: `15,16`

### 2.3 Step 3: Targeted Interactive Interview
To prevent unnecessary prompting and preserve developer focus, the agent executes an interactive interview phase bounded by a strict rule: **ask at most three questions**.

The interview phase follows specific execution constraints:
*   **Interview Bypass:** The interview is skipped entirely if an `--update` merge operation is performed on an existing, valid README, or if the developer supplied all necessary parameter inputs via CLI flags at invocation.
*   **Targeted Questioning:** When required data cannot be derived from repository scan manifests, the agent prompts the user exclusively for critical missing details, such as:
    1.  A concise project tagline explaining why a stranger should care.
    2.  The primary target audience or primary use case.
    3.  The definitive end-user installation command.
    4.  Whether to generate a standalone `CONTRIBUTING.md` file alongside the README.

### 2.4 Step 4: Markdown Generation & Merge Markers
The generation phase constructs the document according to a structured layout hierarchy detailed in `references/compose.md`. Standard section layout order proceeds as follows:

1.  **Hero Block:** Centered header featuring an ASCII box title or a Capsule Render waving SVG banner styled according to the project personality palette.
2.  **Badge Bar:** Status badges, tech icons, and optional social proof indicators.
3.  **Hook Paragraph:** A concise 2–3 sentence overview defining the core value proposition of the project.
4.  **Features Grid:** A two-column structural summary derived strictly from implemented codebase features.
5.  **Quick Start:** Valid installation and execution commands supported by detected package managers or toolchains. Collapsible `<details>` tabs are generated only when two or more package managers or installers are detected in the repository. For repositories classified under the `agent-skill` personality, the primary installation line must explicitly render as `npx skills add {owner}/{repo}` whenever the git origin remote is hosted on GitHub.
6.  **Architecture:** A Mermaid `graph LR` flowchart, included automatically when the codebase contains three or more top-level source directories.
7.  **Directory Tree:** A clean text layout highlighting key entrypoints while filtering out private configurations and vendor paths.
8.  **Health Scorecard:** A structured status table rendering Unicode progress bars derived directly from boolean scan signals (e.g., CI workflow presence, test suites, linter setups).
9.  **Contributing:** Direct link to `CONTRIBUTING.md` or a short workflow summary.
10. **License:** The detected SPDX license identifier.
11. **Footer:** Capsule Render footer graphic using the exact same `customColorList` palette assigned to the hero header.

#### Visual Predefined Styles and Badges
The generation engine supports three distinct visual themes:
*   `modern` (Default): Incorporates Capsule Render hero graphics, skillicons tech stack badges, and flat-square shields.
*   `terminal`: Utilizes plain ASCII box headers, minimal visual chrome, and stripped-down badge rows. Standard ASCII heroes rely purely on box-drawing characters; `figlet` must not be installed as a side effect of generating documentation, though it may be utilized if already present on the system `PATH`.
*   `minimal`: Renders a simple, clean layout containing only the title, hook paragraph, install command, and license section.

Supported badge styles include `flat`, `flat-square` (default), `for-the-badge`, and `plastic`. The chosen visual style and badge parameters are persisted across runs in `.readme-gen.json` under `"badgeStyle"` and `"style"`.

#### Merge Markers and Update Mechanics
To ensure that hand-written developer documentation is never destroyed during updates, generated sections are wrapped in standard HTML comment boundaries:

```markdown
<!-- readme-gen:start:NAME -->
... generated content ...
<!-- readme-gen:end:NAME -->
```

Standard marker block names include `hero`, `badges`, `tech-stack`, `hook`, `features`, `quick-start`, `architecture`, `tree`, `health`, `footer`, `notebooklm-report`, `notebooklm-mindmap`, `notebooklm-table`, and `notebooklm-metadata`.

```text
          [ Run /readme --update ]
                     │
         Is existing README present
           with valid markers?
            ┌────────┴────────┐
           YES                NO
            │                 │
    Check Refactor          Trigger
     Triggers:            Regenerate
  - Lang/Framework        
    changed?              - Copy README.md ->
  - Monorepo shift?         README.old.md
  - >50% dirs renamed?    - Full pipeline re-run
            │
     ┌──────┴──────┐
     NO           YES
     │             │
  [MERGE]    [REGENERATE]
  Replace     Backup to
  marked      README.old.md
  blocks      & overwrite
  only
```

When invoked with `--update`, the agent evaluates the existing `README.md`:
*   **Merge Execution:** If valid markers exist, top-level directory names remain consistent, and the primary language/framework is unchanged, the agent performs an inline merge. It updates only the content inside marked sections while leaving all custom, unmarked user prose untouched.
*   **Full Regeneration Trigger:** Full regeneration is triggered if a major architectural refactor occurs—such as a primary language or framework change, structural conversion to or from a monorepo, missing comment markers, or renaming more than 50% of top-level source directories. The skill automatically backs up the existing file to `README.old.md` and notifies the user before writing the updated document.

#### Content Safety Rules
During synthesis, the agent enforces strict safety guidelines:
*   All secret tokens, local absolute paths (e.g., `/Users/...`, `/home/...`), and internal system identifiers are scrubbed.
*   Prose must use active voice, short sentences, and omit vague marketing adjectives.

### 2.5 Step 5: Linter Verification & Quality Gate
Before execution is marked complete, the skill runs an automated validation script against the output file:

```bash
node scripts/lint-readme.mjs "<repo-root>/README.md"
```

The linter utility inspects the file against a suite of rules to ensure structural integrity and safety:
1.  **Syntax and Marker Completeness:** Verifies that all opened `<!-- readme-gen:start:NAME -->` tags possess corresponding closure tags.
2.  **Secret and Path Leakage:** Checks for accidental inclusions of credentials, private tokens, or absolute local machine file paths.
3.  **Honesty and Schema Alignment:** Confirms that no ungrounded coverage percentages or unsupported installation steps were introduced.

If the linter reports any validation failures, the agent must fix the flagged errors and re-run `lint-readme.mjs`. Execution cannot be claimed as finished while linter errors persist.

---

## 3. Advanced Features & Optional Integrations

### 3.1 GitHub Badge Integration Strategy
The skill implements a conservative, auth-free strategy for displaying external badges. GitHub-specific social badges (such as star counts, fork numbers, or workflow status indicators) are rendered **only** when the local git configuration includes an `origin` remote pointing to a valid GitHub repository (`github.owner` and `github.repo`).

Badges are organized into up to three structured rows, capped at a maximum of approximately twelve badges to prevent visual clutter:
*   **Row 1 (Status & Metadata):** CI workflow status, SPDX license, latest tag/version, and an Agent Skills compatibility badge (if classified as an `agent-skill`).
*   **Row 2 (Tech Stack):** Up to 8 technology icon slugs generated via `skillicons.dev` based on scanned dependencies.
*   **Row 3 (Social Proof):** GitHub stars, forks, and open issues (omitted if no GitHub origin remote exists).

Selected badge styles (`flat`, `flat-square`, `for-the-badge`, or `plastic`) can be passed via the `--badges` flag or stored in `.readme-gen.json`. If the project is hosted in a private repository or lacks a GitHub remote, social proof badges are omitted automatically. The skill never requires GitHub authentication tokens or API access keys to render documentation.

### 3.2 Optional NotebookLM Synthesis Workflow
When deep conceptual documentation or executive briefings are requested, the skill supports integration with Google NotebookLM via the `--with-notebooklm` command-line flag or explicit prompt instructions.

#### Execution Requirements and Fencing
1.  **Authentication Verification:** Before initiating synthesis, the agent verifies CLI authentication by executing `notebooklm list --json`.
2.  **Strict Source Fencing:** The workflow allows **only** public Markdown files specified by the user (such as `README.md`, `SKILL.md`, or explicit repository documentation files in `docs/`). Uploading `.env` files, credentials, lockfiles, JSON configurations, private keys, operator documentation, or compiled binaries is strictly prohibited.
3.  **Ingestion Error Handling:** If any uploaded Markdown source fails during ingestion, the agent must explicitly delete the failed source from the notebook session before proceeding.

#### Artifact Generation and Storage
*   **Document Generation:** The agent creates a dedicated notebook for the repository and generates a detailed report (`briefing-doc`) using the `--wait` flag. An optional mind-map artifact can also be generated; however, the `--wait` flag must **not** be passed to mind-map generation commands unless explicitly documented by the installed CLI version.
*   **Local Storage:** Generated synthesis artifacts are downloaded and stored locally inside a dedicated `.readme-notebooklm/` directory, which is automatically added to `.gitignore`.
*   **README Integration:** Rather than dumping the entire briefing document into the project landing page, the agent extracts a concise, un-inflated summary snapshot and embeds it within designated markers inside `README.md`:

```markdown
<!-- readme-gen:start:notebooklm-report -->
... brief grounded snapshot ...
<!-- readme-gen:end:notebooklm-report -->
<!-- readme-gen:start:notebooklm-metadata -->
... notebook title, artifact type, and date ...
<!-- readme-gen:end:notebooklm-metadata -->
```

All marketing inflation added by external LLM summaries is scrubbed to remain strictly aligned with verified repository source facts.

---

## 4. Invocation Reference & Command Options

The skill provides a clean command interface accessible directly from the host agent prompt. Below is a comprehensive summary of supported CLI commands and operational flags:

| Command Invocation | Operational Description |
| --- | --- |
| `/readme` | Scans the current working directory, executes classification and interview steps, and writes `README.md`. |
| `/readme /path/to/repo` | Scans a target repository directory at the specified path and generates documentation. |
| `/readme --style terminal` | Generates a README using the ASCII box hero style with minimal visual chrome. |
| `/readme --style minimal` | Generates a compact README containing only the project title, hook paragraph, installation, and license. |
| `/readme --update` | Performs an in-place merge of marked blocks in an existing README without altering custom prose. |
| `/readme --contributing` | Generates a standard `CONTRIBUTING.md` document alongside the primary `README.md`. |
| `/readme --badges for-the-badge` | Overrides the default `flat-square` badge visual styling across all rendered status badges. |
| `/readme --with-notebooklm` | Executes the optional NotebookLM synthesis workflow to generate executive briefing snapshots from Markdown sources. |