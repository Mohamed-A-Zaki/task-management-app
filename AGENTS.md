# Project rules: spec-driven development

This project is built from approved specs, in a fixed order:

Features + PRDs -> TDRs -> Design System -> Product Design (client approval) -> Database Design -> Architecture -> Tasks -> Implementation

A big project is organized as epics -> features -> tasks (optionally mirrored to GitHub issues with `/sdd:tracker`) and built **one feature at a time** (`docs/features/`): Planned later -> Specifying -> Designing -> Planning -> Building -> Done.

Everything the process produces lives in `docs/` (specs and plan only). Application code lives at the project root, laid out as `docs/ARCHITECTURE.md` says.

## How to work

- For every implementation or delivery session, read [Task delivery](docs/TASK-DELIVERY.md) first. Follow its branch, CI, review and merge gates, including when continuing a task in a new thread. Offer the next step when authorization is missing.

- **Implementing a task:** use `task-implementer` directly; it needs nothing else. One new session per task.
- **Everything else:** start with the `spec-driven-development` skill (in `.agents/skills`). It detects where the project is, runs the next step with the right skill, stops between steps to confirm, and asks only at decision points.
- Steps, gates, and statuses are defined in `.agents/skills/spec-driven-development/references/steps.md`. Read only the section for the current step.
- Skills: `prd-writer`, `tdr-writer`, `design-system-builder`, `product-designer`, `database-designer`, `architecture-builder`, `task-planner`, `task-implementer`, `sdd-code-review`, `sdd-refactor`. Slash commands you run yourself: `/sdd:tracker` (GitHub issues), `/sdd:pr` (branch, commit, push, pull request, merge, delete branch), and `/sdd:parallel` (which tasks can run at the same time).
- Checker (run from the project root): `python3 .agents/skills/spec-driven-development/scripts/sdd_check.py status | context TASK-NNN | tests <ID|release> | check | linkify | index | impact <ID> | facts | feature FEAT-NNN [--set Stage] | parallel [FEAT-NNN] | tracker | tracker-diff FILE | set-issue ID N | labels`. `check` must report 0 errors before moving to the next step.

## Rules (always)

- UI tasks are built from Approved screens in `docs/design/`. Checks follow `docs/QUALITY.md` and the task's Risk.
- Agents `sdd-qa` and `sdd-reviewer` (Claude Code, Codex) are for High risk tasks and finished features only.
- Start only a `Ready` task in `docs/tasks/` using `task-implementer`. Resume only your assigned in-progress task. One task per implementation session. Use only the current checkout. Never create additional Git worktrees or clones. Follow the [shared checkout rules](docs/TASK-DELIVERY.md#parallel-tasks) for approved batches. Code goes at the project root, never inside `docs/`.
- Never build on anything marked `Not decided yet`, `Not approved`, or `Blocked`. A recommended option is not a decision.
- Never edit a decided spec. Record a new decision and mark the old one `Superseded by ...`, then update everything that referenced it (use `impact <ID>`), in step order.
- Stop and ask before moving from one step to the next, and between implemented tasks.
- No ad hoc changes: every code change is a task (Build, Fix, or Refactor) and every spec change is a new decision. When the user reports a bug or issue (`bug: ...`), triage it first (defect, spec gap, works as specified, new requirement, structure problem), confirm the route, then follow it. Stay inside this system.
- Work on one feature at a time and read only that feature's records.
- To see which tasks can be worked on at the same time, the user runs `/sdd:parallel`; it only reports (waves of tasks with finished dependencies and disjoint `Touches`); never start work in parallel unasked.
- If something is unclear, ask it as a choice question (recommended option first, last option "Not decided yet"). Do not assume.
- If a spec must change while planning or coding, stop and go back to the step that owns it.
- Every reference to another record is a clickable relative link; run `linkify` after writing.
- Do not commit, push, or deploy unless asked.
- Talk to the user in their language; write all files in English.
- The user can say "stop and save" at any time; resume later with "continue".
- If `docs/tracker.md` is enabled, remind the user to run `/sdd:tracker sync` after steps and tasks; never run it unasked. GitHub issues created outside the plan are triaged, not ignored; an issue closed on GitHub does not make a task Done until it is verified.
- Scaffolding and generation use the stack's CLIs (the commands recorded in the TDRs), never hand-written boilerplate: create the project with the framework's create command, add dependencies with the package manager, add library components and migrations with their CLIs.
- Tasks are right-sized slices (not single steps, not whole features) and live in `docs/tasks/<feature-folder>/`.

## Release rules for every session

**Current release: R1.** Work one release at a time under [BUSINESS.md, section 16](ref/BUSINESS.md#L224). These release rules take precedence over any earlier instruction to work across releases or approve decisions automatically.

1. Never create tasks, application code or migrations for a later release. Cross-release PRD classification is documentation only.
2. Classify every PRD, including superseded records, in the [PRD index](docs/prds/README.md) by release R1 through R5. Report mixed-release decisions to the user before splitting them. Wait for their direction. A later-release clause in a mixed PRD is outside current implementation scope.
3. Follow this order for each release, respecting the approval gates in [AGENTS.md](AGENTS.md).
   - Review the release's PRDs first. Report assumptions, conflicts, omissions and every Not approved decision.
   - Prepare only the TDRs needed for this release.
   - Review and update the existing [architecture](ref/ARCHITECTURE.md), [database](ref/DATABASE.md) and [design system](ref/DESIGN-SYSTEM.md) in place. Never recreate them from scratch.
   - Plan tasks only for the current release.
   - Implement in order by default. Only an explicit user request for an [independent parallel batch](docs/TASK-DELIVERY.md#parallel-tasks) permits concurrent implementation within this feature and release. Confirm before starting another batch or task. Do not close any task until all applicable conditions in [TECHNICAL.md, section 10](ref/TECHNICAL.md#L159) are met and verified.
4. When information is missing or contradictory, stop the affected work and ask the user with choices. Put the recommendation first and "Not decided yet" last. Never assume an answer.
5. At release end report completed work, remaining work and test results. Advance the current release only after explicit user approval. Approval of an individual step or task does not authorize a new release.
