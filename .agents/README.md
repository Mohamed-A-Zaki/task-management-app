# Spec-Driven Development Kit

Eleven skills, two subagents, and three slash commands that take a big project from a business description to verified code, **one feature at a time**, in a fixed order, with you deciding only at decision points, stopping between steps, and everything linked and in sync. Read `USAGE.md` first (short, in Arabic).

```
Features + PRDs -> TDRs -> Design System -> Product Design -> Database Design -> Architecture -> Tasks -> Implementation
```

## What the project looks like

Everything the process produces lives in `docs/`. The code lives at the project root.

```
your-project/
├── docs/
│   ├── README.md          project map: links to everything
│   ├── epics/             step 1 (optional): groups of features
│   ├── features/          step 1: the feature map
│   ├── prds/              step 1
│   ├── tdrs/              step 2
│   ├── design-system/     step 3
│   ├── design/            step 4: flow, prototype, client approval
│   ├── DATABASE.md        step 5
│   ├── ARCHITECTURE.md    step 6
│   ├── tasks/             step 7: one folder per feature (+ general/)
│   ├── QUALITY.md         quality matrix and test commands
│   └── tracker.md         GitHub tracker settings (if used)
├── AGENTS.md, CLAUDE.md   rules for any agent
└── src/ ...               step 8: the code
```

Every mention of another record (`FEAT-001`, `PRD-004`, `TDR-002`, `DB-006`, `DS-012`, `ARCH-003`, `TASK-005`) is a clickable link.

## What is inside

| Skill | Role |
|---|---|
| `spec-driven-development` | Orchestrator + checker script: state, features, gates, stops between steps, sync, audit, bug triage |
| `prd-writer` | Step 1: feature map + PRDs |
| `tdr-writer` | Step 2: TDRs |
| `design-system-builder` | Step 3: `design-system/` |
| `product-designer` | Step 4: screens, prototype, client approval |
| `database-designer` | Step 5: `DATABASE.md` |
| `architecture-builder` | Step 6: `ARCHITECTURE.md` |
| `task-planner` | Step 7: tasks per feature (Build, Fix, Refactor) |
| `task-implementer` | Step 8: implements a Build or Fix task and verifies it |
| `sdd-code-review` | Spec-aware code review (read-only), routes findings |
| `sdd-refactor` | Executes a planned Refactor task without changing behavior |

### Subagents

`sdd-qa` and `sdd-reviewer` check finished work with a fresh context. Used for High risk tasks and finished features. Source in `agents/`; the installer writes `.claude/agents/*.md` and `.codex/agents/*.toml`.

### Slash commands (you run them, they never start on their own)

| Command | What it does |
|---|---|
| `/sdd:tracker setup \| sync \| status \| intake` | Mirrors epics, features, and tasks to GitHub issues and sub-issues with `gh`; imports issues created outside the plan |
| `/sdd:parallel [FEAT-NNN]` | A read-only report: waves of tasks that can be worked on at the same time (finished dependencies, no shared files). Starts nothing |
| `/sdd:pr [plan] [branch] [--squash\|--merge\|--rebase] [--no-merge]` | New branch, commit, push, pull request, merge, delete the branch, with checks and safety rules |

They are Claude Code commands (installed to `.claude/commands/sdd/`). The GitHub CLI (`gh`) with `gh auth login` is required.

Steps, gates, statuses and rules: `skills/spec-driven-development/references/steps.md`.

## Install on a new project

1. Extract `sdd-kit.zip` anywhere (for example `~/tools/sdd-kit`). It is the installer, not part of your project.
2. Run it with your project folder:

```bash
bash ~/tools/sdd-kit/install.sh /path/to/your-project
```

| Option | Effect |
|---|---|
| `--agent claude` (default) | Skills go to `<project>/.claude/skills/` (Claude Code) |
| `--agent codex` | Skills go to `<project>/.agents/skills/` (Codex) |
| `--agent both` | Both folders |
| `--global` | Per-user folders (`~/.claude/skills`, `~/.agents/skills`), usable in every project |
| `--skills-dir <dir>` | Any other folder |
| `--force` | Replace skills already installed (use this to upgrade) |

It also installs the slash commands (Claude Code), creates `docs/README.md`, and adds `AGENTS.md` and `CLAUDE.md` to the project root if they do not exist. Nothing existing is overwritten. Restart the agent if it was running. The checker script needs Python 3 (standard library only). The commands need the GitHub CLI (`gh`, version 2.94.0 or newer for native sub-issues) and `gh auth login`.

For Claude.ai (web/app), upload the files in `dist/` (one `.skill` per skill) instead of running the script.

## The checker

`skills/spec-driven-development/scripts/sdd_check.py` (run from the project root) verifies things without an LLM reading every file: `status`, `check`, `linkify`, `index`, `impact <ID>`, `facts`, `feature`, `parallel`, `tracker`, `tracker-diff`, `set-issue`, `labels`. The agent runs it automatically; you can run it yourself:

```bash
python3 .claude/skills/spec-driven-development/scripts/sdd_check.py status
python3 .claude/skills/spec-driven-development/scripts/sdd_check.py check
```
