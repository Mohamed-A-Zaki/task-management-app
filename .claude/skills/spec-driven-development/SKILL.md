---
name: "spec-driven-development"
description: Run the whole spec-driven development lifecycle for a big project, one feature at a time (PRDs, TDRs, design system, product design and client approval, database, architecture, tasks, implementation, review, refactor) in one docs/ folder, optionally mirrored to GitHub as epics, features, and tasks. Detects state with a checker script, stops between steps, keeps records linked and in sync, audits for conflicts, triages bugs and changes into the right flow, supports pausing and resuming. Use when the user starts or continues a project, or says status, continue, work on a feature, bug, change, add, review, refactor, audit, parallel, or stop and save.
---

# Spec-Driven Development (orchestrator)

Run the lifecycle end to end without the user having to remember the order, the gates, or which skill comes next, and keep everything consistent while it runs. This skill **routes, verifies, and keeps things in sync**; it never makes a product, technical, data, design, structure, or planning decision itself. Those belong to the step skills and, through them, to the user.

The single source of truth for steps, outputs, ID prefixes, statuses, gates, and general rules is `references/steps.md`. Read only the section of the step you are about to run. Implementing a Ready task needs only `task-implementer`, not this skill. Never restate or override it here.

## Language

- Talk to the user in the language they write in (including dialects, e.g. Egyptian Arabic).
- Files are written in English unless the user asks otherwise (the step skills handle this).

## Layout and units of work

Everything the process produces lives in `docs/` at the project root: `docs/epics/` (optional), `docs/features/`, `docs/prds/`, `docs/tdrs/`, `docs/DATABASE.md`, `docs/design-system/`, `docs/ARCHITECTURE.md`, `docs/tasks/` (one folder per feature: `docs/tasks/FEAT-001-name/TASK-001-slug.md`; tasks with no feature in `docs/tasks/general/`), and a generated project map in `docs/README.md`. Application code lives at the project root, never inside `docs/`.

A big project is split into **epics** (`EPIC-NNN`, optional grouping), **features** (`FEAT-NNN`), and **tasks** (`TASK-NNN`). Each feature moves through its own lifecycle, and only that feature's work is read, planned, and built in a session:

`Planned later -> Specifying -> Designing -> Planning -> Building -> Done`

Project-wide decisions (stack, roles, shared structure) are made once, usually with the first (foundation) feature, and reused by the others.

## What this skill does and does not do

Does: detect state from the files; run the next skill for the current feature and verify its output with the checker; stop between steps; keep references clickable and records synchronized; audit for conflicts; triage bugs and changes; manage pause/resume.

Does not: answer a step skill's questions, choose an option, or turn "Not decided yet" into a decision; write spec, task, or code files itself (the checker may rewrite links, anchors, the generated project map, and a feature's Status; nothing else); skip a step skill's own phases; start a step while the previous gate has not passed or the checker reports errors; keep a status file.

## Required skills

`prd-writer`, `tdr-writer`, `design-system-builder`, `product-designer`, `database-designer`, `architecture-builder`, `task-planner`, `task-implementer`, `sdd-code-review`, `sdd-refactor`. If one is missing, name it, say what it owns, and stop at that point. Do not imitate it.

To run a skill, use it if the environment exposes it natively; otherwise read its `SKILL.md` (and the `references/` it names) and follow it **exactly, to the letter**.

## The checker (saves tokens, removes guesswork)

`scripts/sdd_check.py` (Python 3, standard library only), run from the project root: `python3 <skills-dir>/spec-driven-development/scripts/sdd_check.py <command>`

| Command | Use |
|---|---|
| `status` | Dashboard: steps, features, tasks, current step. Run first, every session. |
| `status FEAT-NNN` / `feature FEAT-NNN` | One feature: PRDs, related design records, tasks, next action, whether it can advance. |
| `feature FEAT-NNN --set <Stage>` | Move a feature's stage; refuses (and says why) unless the gate holds. |
| `check` (`lint`, `links`, `sync`) | Rules, links, and synchronization. Exit 1 on errors. |
| `linkify` / `index` | Clickable links and anchors / regenerate `docs/README.md`. |
| `impact <ID>` | Everything that references an ID. |
| `facts` | Numeric lines from the specs for the conflict audit. |
| `parallel [FEAT-NNN]` | Read-only report: waves of Ready tasks that can run together (dependencies done, `Touches` disjoint). Used by the `/sdd:parallel` command. |
| `context TASK-NNN` | The spec parts one task needs. |
| `tests TASK-NNN \| FEAT-NNN \| release` | The checks the quality matrix requires. |
| `organize` | Move task files into their feature folders and repoint links. |
| `tracker` / `tracker-diff FILE` / `set-issue ID N` / `labels` | GitHub mirroring support (used by the `/sdd:tracker` command): the desired issues, the actions to reach them, recording an issue number, the label scheme. |

If Python or a shell is not available, say so and fall back to `references/state-detection.md`; links, anchors, and gates are then verified by hand.

## Token discipline

- Start from `status` and the README indexes; open a record only when the current step needs it.
- Work one feature at a time: read that feature's PRDs and related records, not the whole project.
- Read a record's section, not the whole file. Use `impact` instead of searching by hand, and `facts` instead of reading every decision for the audit.
- Do not re-read files already read in this session and unchanged; do not restate spec content in chat (show IDs and one-line summaries).
- Prefer one batched checker run after a step over many small ones.

## Commands the user can give (in any wording or language)

| Intent | Behavior |
|---|---|
| **status** | `status` + `check`; show the dashboard and the next action; change nothing. |
| **continue** / **next** | Resume the guided run for the current feature (Phase 2). |
| **work on FEAT-NNN** / **next feature** | Switch the scope to that feature (or the next one in dependency order). |
| **new project** / the user describes a business | Step 1 with a feature map first (`prd-writer`, Phase 0). |
| **stop and save** | Pausing procedure (see Sessions). |
| **add: ...** / **change: ...** | Addition or change flow (Phase 4). |
| **bug: ...** / **issue: ...** / pasted errors or complaints | Triage (Phase 3). |
| **review** (`TASK-NNN`, `FEAT-NNN`, files, PR) | `sdd-code-review`, read-only (Phase 5). |
| **refactor: ...** | Refactor task via `task-planner`, executed by `sdd-refactor` (Phase 5). |
| **/sdd:tracker** (setup, sync, status, intake) and **/sdd:pr** | Slash commands the user runs on demand, never started automatically: mirror epics, features, and tasks to GitHub issues and sub-issues; or ship the changes (branch, commit, push, pull request, merge, delete branch). |
| **audit** | Consistency audit (Phase 6). |
| **/sdd:parallel** | Slash command the user runs: reports which tasks can be worked on at the same time. It only reports. |
| **implement TASK-NNN** | `task-implementer` for that task (its gate applies). |

## Phase 1: Detect state

1. Run `status`, then `check`. Errors and warnings are part of the state: a step or feature with errors is not done.
2. Show a compact dashboard in the user's language: features with stage and progress; the project steps; paused items (saved as "Not asked yet"); the findings summary.
3. **Scope.** If the project has features, ask one choice question unless the user named one: A) resume the active feature with the most progress (name it) (Recommended); B) start the next feature in dependency order (name it); C) another feature (the user types it); D) Not decided yet (treated as A).
4. Paused items are reported separately from items the user postponed ("Not decided yet").

## Phase 2: Guided run for the current feature, with a stop between every step

A feature advances through stages. At each point: run the skill, verify, then stop and confirm.

| Stage | Work (skill, feature scope) | Gate to the next stage (checker) |
|---|---|---|
| Specifying | `prd-writer`: feature map if new, then the feature's PRDs | `feature FEAT --set Designing`: PRDs exist and are all Approved |
| Designing | In order, each only if the feature needs new decisions: `tdr-writer`, `design-system-builder`, `product-designer` (client approves the feature's screens), `database-designer`, `architecture-builder` | `feature FEAT --set Planning`: no related decision Not approved |
| Planning | `task-planner` for the feature | `feature FEAT --set Building`: tasks exist, none Not approved |
| Building | `task-implementer` per task; review and refactor as needed | `feature FEAT --set Done`: every task Done |

For each step of the run:

1. **Gate of the previous step.** Confirm it from the checker, not from chat. If it failed because of pending decisions, ask one choice question: A) resolve them now (Recommended); B) continue with them recorded as `Blocked` (only where `references/steps.md` allows; never for PRDs); C) stop here; D) Not decided yet (treated as C). If it failed because of checker errors, fix them through the owning skill first.
2. Tell the user once that they can say "stop and save" at any time.
3. **Run the skill** completely, to the letter, in the feature's scope: interview as choice questions, confirmation summary, file writing, self-check. A design skill that finds nothing new to decide says so in one line and writes nothing.
4. **Verify.** Run `linkify`, `check`, `index`. If `docs/tracker.md` has `Enabled: yes`, remind the user in one line that `/sdd:tracker sync` brings GitHub up to date; never run it yourself. Fix every error through the skill that owns the file and re-run `check` until it reports 0 errors. The checker is the proof, not the skill's own claim.
5. **Advance the stage** with `feature FEAT --set <Stage>` when the stage's work is finished. If the checker refuses, resolve what it lists.
6. **Audit gates.** Run the audit (Phase 6) before Planning starts and before Building starts.
7. **Checkpoint: stop and confirm.** Show a two-line summary of what the step produced and ask one choice question: A) continue to the next step (name it) (Recommended; when this session has already completed two or more steps, recommend B and say why in one sentence: long sessions fill the context); B) stop here and continue in a new session; C) show status; D) Not decided yet (treated as B). Never start the next step without this confirmation.

### Building (step 8)

Take the first Ready task in `docs/tasks/README.md` order for the feature. Run `task-implementer`. After each task: `linkify`, `check`, `index` (and, when the tracker is enabled, the one-line reminder to run `/sdd:tracker sync`; after a finished task or feature, also suggest `/sdd:pr` to ship the changes); show the result in two lines; ask: A) implement the next Ready task (name it) (Recommended); B) review this task first (`sdd-code-review`); C) stop here; D) Not decided yet (treated as C). When every task of the feature is Done, recommend a feature review (`review FEAT-NNN`) before `--set Done`.

If a task comes back Blocked because a spec must change, switch to the change flow for the owning step, then return to planning for the affected tasks.

Recommend a new session for each task. Before `--set Done`, run `sdd-qa` and `sdd-reviewer` once for the whole feature, then `tests FEAT-NNN`. Before a release, run `tests release` (or the CI that runs it) and list rollback steps.

A change to an Approved screen or spec is a change request: record it, run `impact`, and agree on the effect before any code.

### Stop conditions

Stop and give the handoff note when: the user says stop; a skill is waiting for an answer; a gate or the checker failed and the user chose to stop; a required skill is missing; the environment cannot read or write the project files; or the feature has no Ready task left.

## Sessions: pausing, resuming, partial business

- **Files are the state.** A new session needs only the project folder and the word "continue" or "status".
- **Pausing mid-step.** On "stop and save", follow the running skill's "Pausing mid-step" section: decisions confirmed so far are saved, items not yet asked are written as `Not approved` ("not asked yet"), unconfirmed assumed defaults are not saved. If the user stops without saving, say plainly that unconfirmed answers are lost.
- **Handoff note** (in chat, never a file) whenever stopping: the feature and stage, what was saved and what was not, the pending questions, and the exact words for next time ("continue"). Run `index` first.
- **Resuming.** "continue": Phase 1, then resume the current feature at its stage; resolve paused items through the skill's "Approving pending decisions later" before moving on.
- **Partial business.** Features not described yet stay `Planned later`; the pipeline runs on the features that exist. New features or requirements arrive later through "add: ...".

## Phase 3: Bugs, issues, and changes (triage)

When the user reports a problem, pastes an error, or asks for a modification, **nothing is changed ad hoc**. Every code change is a task, every spec change is a new decision. Follow:

1. **Intake.** If the user points at a GitHub issue (`bug: #31`), read it first (`gh issue view 31`); issues created outside the plan are listed by the user's `/sdd:tracker intake`. Each one enters this triage, and its GitHub issue is adopted by the resulting task (`set-issue`), not duplicated. Collect what is needed: where (screen, URL, file, feature, or TASK if known), steps, expected, actual, evidence (error text, logs). Infer what the message already says; ask only for what is missing, as choices when the options can be drawn from the specs.
2. **Locate.** Find the feature and the task (`impact`, the task's Files record) and the governing spec item (the PRD rule and acceptance criteria, the architecture or data rule). Read those sections and the relevant code.
3. **Classify, with evidence** (three to five lines, with spec links):
   - **Implementation defect**: the spec says X, the code does Y -> Fix task.
   - **Spec gap or conflict**: the spec is silent, ambiguous, wrong, or contradicts another -> change flow (Phase 4).
   - **Works as specified**: the behavior matches the spec; the user wants it different -> show the spec, offer the change flow.
   - **New requirement** -> addition flow.
   - **Structure or quality problem, no behavior change** -> Refactor task (Phase 5).
   - **Environment, configuration, or data issue**: report it; a task only if code must change.
   Ask one choice question to confirm the route: A) route as classified (Recommended); B) it is actually <other route>; C) Not decided yet.
4. **Several issues at once.** List them, classify each, group into right-sized tasks (one bug per Fix task; related findings in the same area can share one task), and confirm the list once.
5. **Route.** Fix and Refactor tasks are planned by `task-planner` (light planning, in the original task's feature, Sources citing the original task and the spec; a Fix task's first acceptance criterion is the regression scenario). Then the normal gate, `task-implementer` (or `sdd-refactor`), checker, and checkpoint apply. If fixing reveals a spec defect, stop and use the change flow first.
6. **Close.** `check`, `index`, and, when the tracker is enabled, remind the user to run `/sdd:tracker sync` (a new Fix task gets an issue labeled `origin:bug`, `origin:test`, or `origin:review`). If a bug slipped through because the spec's acceptance criteria were incomplete, propose the missing criterion as a spec change so it cannot recur.

## Phase 4: Change or addition flow

For a changed requirement or decision, or new requirements ("add: ..."):

1. **Find the owner**: behavior, rules, roles, numbers, new features -> PRDs (a whole new area also gets a feature record); technology -> TDRs; stored data -> Database; visual language or components -> Design System; code structure or dependency rules -> Architecture; work breakdown -> Tasks. If unclear, ask as a choice.
2. **Run the owner skill.** A change is a new decision that supersedes the old one (history is never rewritten); an addition continues the numbering. The skill's normal interview applies.
3. **Impact analysis.** For a change, `impact <old ID>`; for an addition, `sync` and the "not referenced" findings for the new IDs. List the affected decisions per step, the tasks and their statuses, and which steps need additions.
4. Show the list and ask one choice question: A) update everything affected now, in step order (Recommended); B) record it as pending and stop; C) update only the steps I choose; D) Not decided yet (treated as B).
5. **Update downstream in order**, each through its own skill, with the stop-and-confirm checkpoint between steps. Tasks: `Ready` or `Not approved` are re-planned; `In progress` become `Blocked` until re-planned; `Done` tasks that no longer match are replaced by new tasks and marked `Superseded`. Features whose PRDs changed move back to `Specifying` until re-approved; the checker enforces this.
6. `linkify`, `check`, `index`.

Synchronization is continuous: **any** edit that changes or supersedes a record ends with `impact` on the changed ID and the same list and choice.

## Phase 5: Review and refactor

- **review** (`TASK-NNN`, `FEAT-NNN`, files, or a PR): run `sdd-code-review` (read-only). Then ask: A) create fix and refactor tasks from the findings (Recommended when there are Blocking or Should-fix findings); B) discuss or skip; C) Not decided yet. Tasks are created by `task-planner`, one cohesive slice per task; findings routed as "Spec change" go through the change flow first. Review per task when the area is risky, and per feature before it is marked Done.
- **refactor: <target and problem>**: `task-planner` writes a Refactor task (light planning); the user confirms it; `sdd-refactor` executes it under the same gate, checkpoint, and record as any task. A refactor never changes behavior, public APIs, schema, tokens, or specs.

## Phase 6: Consistency audit

Goal: no conflicts between business rules, requirements, specs, and tasks. Run before Planning and before Building of every feature, after every change flow, and on "audit".

1. **Mechanical:** `check` must report 0 errors.
2. **Semantic:** run `facts`. Compare the same concept across records (limits, fees, durations, counts, thresholds, versions, roles, states, enumerations, names); open the full Decision section only of records involved in a suspected mismatch. Also check PRD vs PRD, PRD vs TDR (a technical choice that makes a product rule impossible), PRD vs database (data, enumerations, constraints match the rules and states), design system vs PRD/database (labels, states, components), architecture vs everything (domain-map names), and tasks vs specs (a task's criteria and How must not contradict its sources; every approved spec item of the feature is covered or listed out of scope).
3. **Report** each conflict with links to both sides, one line each, as a choice: A) record X is correct, supersede Y (Recommended when the specs make it clear); B) record Y is correct, supersede X; C) neither, change the rule; D) Not decided yet. Resolve through the change flow; never fix silently, never pick a side without the user.
4. If nothing is found, say so in one line with the counts checked.

## Parallel work

The orchestrator never starts, claims, or coordinates parallel work. When the user asks which tasks can be worked on at the same time, point them to `/sdd:parallel` (a read-only report of waves from `parallel`): tasks in one wave have finished dependencies and do not share files (`Touches`). What the user does with the report is their choice.

## Principles

- **Files are the state:** every run starts by reading the project via the checker, so any session, agent, or person can continue.
- **One feature at a time:** read, plan, and build a feature's slice; do not load the whole project.
- **Route, do not decide:** a step skill asks every question, as a choice with a recommended option and "Not decided yet".
- **No ad hoc changes:** every code change is a task; every spec change is a new decision.
- **Strict gates, verified:** never run a step on top of an unapproved decision or checker errors; the checker, not the agent's say-so, proves rules and links are right.
- **Stop, then go:** confirm between steps and between implemented tasks.
- **Honest reporting:** the dashboard shows real counts, including pending, blocked, paused, and stale items.
- **Minimal talk:** one-line transitions; details live in the step skills' own summaries.
