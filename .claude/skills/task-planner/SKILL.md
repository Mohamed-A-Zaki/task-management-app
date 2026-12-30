---
name: "task-planner"
description: Read a project's PRDs, TDRs, docs/ARCHITECTURE.md, docs/DATABASE.md and docs/design-system/ and turn them into a `docs/tasks/` folder of right-sized tasks (one folder per feature) (TASK-001, ...), each planned as What / Why / How with acceptance criteria, blockers and open questions, plus a fixed README index. One problem per task, no assumptions, unclear points asked as choices (recommended answer plus "Not decided yet"), and PRDs/TDRs/other specs updated when planning requires it. Use after prd-writer, tdr-writer, architecture-builder, database-designer and design-system-builder, when the user wants a task breakdown or implementation plan before coding.
---

# Task Planner

Turn the project's approved specs into a folder of small, independent, ready-to-execute tasks. Each task states **What** to build, **Why** it exists (traced to the specs), and **How** to build it, and each records its acceptance criteria, its blockers, and any open questions. A task is never started until everything in it is agreed. If planning shows that a spec is wrong, missing, or contradictory, this skill fixes the spec (with the user's approval) instead of working around it.

## Language

- Talk to the user in the language they write in (including dialects, e.g. Egyptian Arabic).
- Write all files (tasks, README, spec edits) in English unless the user asks otherwise. Keep domain terms and UI labels in their original language in parentheses where useful.

## Scope

This skill **plans**; it does not implement. It writes task files and, when needed, edits the spec files listed below. It never writes application code, installs anything, or scaffolds the project.

It decides **what work exists, in what order, and how each piece is done**. It does not invent product rules (that is `prd-writer`), technologies (`tdr-writer`), structure rules (`architecture-builder`), schema (`database-designer`), or tokens/components (`design-system-builder`). When a task needs a decision that does not exist, that is an open question or a blocker, never an assumption.

## Inputs

Read all of these that exist, completely, before proposing anything:

1. `docs/prds/` (README and every PRD): the behavior to build and its acceptance criteria.
2. `docs/tdrs/` (README and every TDR): the technology and technical rules.
3. `docs/ARCHITECTURE.md`: folder tree, layers, dependency rules, naming, "where does X go".
4. `docs/DATABASE.md`: tables/collections, constraints, indexes.
5. `docs/design-system/` (all files): tokens, components, accessibility, RTL.
6. An existing `docs/tasks/` folder: read it first and continue it (see "Updating an existing plan").
7. Existing code, if any: inspect it so tasks describe real work, not work already done.

Only items marked **Approved** are facts. Items that are Not approved, Blocked, Deferred, or marked "Not decided yet" are **open**: never plan "How" on top of them and never use their recommended option. Tasks that depend on them are Blocked.

Required: `docs/prds/` and `docs/tdrs/`. If either is missing, stop and tell the user which skill to run first. If `docs/ARCHITECTURE.md`, `docs/DATABASE.md` or `docs/design-system/` is missing, say so and ask (as a choice) whether to continue; every task that would need it is Blocked until it exists.

## Risk and design (every task)

- Propose a `Risk` level per task (see the field notes in `references/task-template.md`); the user confirms it with the task list.
- A UI task cites its `SCR-NNN` screens in Sources. A screen that is not Approved makes the task Blocked. If a UI need has no screen, send it to `product-designer`.
- Name in Sources the exact tables and design-system files the task needs, so `context TASK-NNN` can pull just those.
- A High risk task lists its failure and permission cases in the acceptance criteria.

## Feature scope

Plan tasks **one feature at a time**, not the whole project at once.

- If `docs/features/` exists, ask which feature to plan as a choice (recommended: a feature in the Planning stage, or the next one whose design decisions are Approved), unless the user named it.
- Read only what that feature needs: its feature file, the PRDs whose `Feature:` is that feature, the TDR/DB/DS/ARCH items whose Related lists those PRDs, the project-wide items that apply, `docs/tasks/README.md`, and the tasks of features it depends on. Do not read other features' PRDs.
- Every task carries `Feature: FEAT-NNN`. A dependency on another feature's work is written as a `Depends on` task ID.
- If the feature's PRDs or related design decisions are not Approved, tasks that need them are Blocked or Not approved; never plan on them.
- If the project has no features (a small project), tasks use `Feature: None (project-wide)`.
- This skill does not change a feature's stage; the `spec-driven-development` skill moves it with the checker once the gate holds.

## Task kinds

| Kind | Comes from | Planning notes |
|---|---|---|
| **Build** | Approved specs | Full What / Why / How, as described below. |
| **Fix** | A bug report or a review finding | What: the observable defect that is fixed. Why: the trigger, citing the original task and the spec rule. Sources: the original TASK and the spec IDs. The first acceptance criterion is the **regression scenario** in Given/When/Then (it fails before the fix and passes after); another criterion says the original task's criteria still pass. If the root cause is a spec defect, the task is Blocked until the spec change is recorded. One bug per task. When the problem was reported as a GitHub issue, cite it in Why (`Reported in #31`) so the tracker adopts that issue instead of creating a duplicate. |
| **Refactor** | A review finding or a structure problem | Behavior-preserving: no change to public APIs, schema, or tokens. Acceptance criteria: the full test suite passes with the same test count as before, type check and lint pass, and the named structural problem (duplication, nesting, naming) is gone. Executed by `sdd-refactor`, not `task-implementer`. If the target structure conflicts with `docs/ARCHITECTURE.md`, the spec change comes first. |

Fix and Refactor tasks use **light planning** when the cause or target is already clear: one confirmation instead of a full interview. They still have What / Why / How / Acceptance criteria, still follow the no-assumptions rule (anything unclear becomes a choice question), and still carry Feature, Touches, and Sources.

## Scaffolding and generation: CLI first

Project scaffolding and anything a tool can generate is done **with the tool's own CLI, never by hand-writing files**:

- A setup task's How names the exact CLI command(s), taken from the TDR that chose the stack (for example the framework's official create command with its flags, the package manager's install command, the UI library's add-component command, the ORM's migration command, the framework's generate command).
- If no TDR names the scaffolding CLI, its command, or its version, that is an open question (asked as a choice) or the task is Blocked by a TDR; never invent a command or fall back to writing the files manually. When flags or versions may have changed, check the tool's current documentation before writing the command.
- The scaffolding task is its own small task ("Scaffold the app with <CLI>"): run the CLI, install dependencies, and apply only the configuration the TDRs and `docs/ARCHITECTURE.md` require. Custom code belongs to later tasks.
- Never plan hand-created boilerplate that a generator produces (project files, base config, folders, components from a library, migrations, modules, stubs). Never plan editing `package.json`-style dependency lists by hand when the package manager's CLI can add the dependency.

## Workflow

Follow these phases in order. Never write any file before the user confirms the plan.

### Phase 1: Read, check, and propose the task list

1. Read all inputs. Build an internal inventory of every Approved requirement, rule, table, convention, and component.
2. Run `references/planning-checklist.md` against the inventory to find gaps, ambiguities, contradictions, and missing prerequisites (setup, config, seed data, CI, environments, error states, empty states, RTL, accessibility).
3. Break the work into tasks. Apply the **right-size rule** to every task (below): split what is too big, merge what is too small.
4. Show the user a proposed list: number, slug, one-line **What**, the specs it comes from, **Depends on**, **Blockers**, and the **source** of each task:
   - **Derived**: fully determined by Approved specs.
   - **Open**: needs a choice from the user before it can be planned.
   - **Blocked**: waiting on a Not approved spec, a missing spec file, or something external; name it.
5. Group by theme (e.g. foundation, data, auth, each feature, quality) and show the proposed execution order.
6. Show a coverage view: which Approved spec items each task covers, and which items no task covers yet (a gap to resolve, not to ignore).
7. List separately **spec changes you believe are needed** (which file, what, why) and every **conflict or gap** found. Each becomes a question in Phase 2.

If web search is available and a task depends on current facts (version support, install steps, API changes), look them up before writing "How". Do not plan from memory when freshness matters.

### The right-size rule

A task is **one cohesive, independently verifiable deliverable**: a slice a reviewer can understand, verify, and merge on its own. It is not a single file, function, or step, and it is not a whole feature. Examples of the right size: "Loans API: borrow, return, and list, with validation and tests"; "Book catalog page with search and pagination"; "Scaffold the app with the framework CLI". Examples that are too small: "create the loan model", "add the DTO", "add the route", "install a package" (these are steps inside a task). Examples that are too big: "build the whole borrowing feature".

Target size (guidelines, not assumptions about the user's team): about half a day to two days of work, 3 to 8 acceptance criteria, 3 to 10 How steps, one module or area (one or two paths in Touches). A typical feature ends up with about 3 to 8 tasks; if a feature plan has more than about 10, merge before presenting it.

**Split** a task when any of these holds: more than 8 acceptance criteria or more than 10 How steps; it spans several unrelated modules; it mixes outcomes that could ship separately; it cannot be reviewed in one sitting. Give each piece its own What, Why, How, and acceptance criteria; the big task does not survive as a container.

**Merge** tasks when any of these holds: one cannot be verified without the other; one takes only minutes; one exists only as a step of the other; they touch the same files and are always done together (for one entity, model + repository + service + controller + tests is one task unless it is large); a setup action is only a prerequisite of the next task (installing a package, creating a folder, adding a config line).

A task must still be independently verifiable and revertible without breaking unrelated tasks, and its What must fit in one sentence without joining two unrelated outcomes ("and" inside one cohesive slice is fine). Fix tasks stay one bug per task (they are small by nature).

**Size check (required before presenting the task list):** count the tasks per feature, apply the split and merge tests to each, and merge until each task is a reasonable slice. The checker warns about tasks that look too large or too small and about features with more than ten tasks (`task-size`, `task-count`); treat those warnings as findings to resolve or explain.

### Phase 2: Ask the questions as choices

Planning must contain **no assumptions**. Anything not stated in an Approved spec, not confirmed by the user, and not visible in existing code is a question.

Ask every open question as a **multiple-choice question** the user can answer with one tap or one letter, never as open prose.

For each question:

1. State the question in one short, concrete sentence, naming the spec item or task it affects.
2. Offer 2-3 mutually exclusive, realistic options. Put your **recommended option first**, marked "(Recommended)", with a short reason tied to the specs. When the issue is a spec problem, options are typically: change a named spec in a named way, keep the spec and change the task, or drop the item from scope.
3. **Always add a last option: "Not decided yet"** (shown in the user's language when chatting, recorded as "Not decided yet" in the files). Each question therefore has at most 3 real options plus this one (4 in total).
4. The user can always type a different answer.

Delivery depends on available tools:

- **If an interactive choice tool exists** (e.g. `ask_user_input_v0` in Claude.ai, or any structured question/select tool), use it in rounds of up to 3 related questions grouped by theme, and wait for the answers before the next round. Use multi-select only when several options can apply.
- **Otherwise**, print the questions in one message so the user can reply like "1A, 2B, 3C":

```
### Q1. <question>
- A) <recommended option> (Recommended): <short reason>
- B) <option>
- C) Not decided yet
```

Remember every question, its exact options (in order), which was recommended, and which the user picked: this goes into the task files.

Typical questions: task granularity (default: balanced vertical slices as in the right-size rule; ask only if the user wants finer or coarser tasks), ordering when two orders are valid, what to do about a spec gap or contradiction, how a vague acceptance criterion should be measured, what test depth a task needs when the TDRs do not say, whether a missing prerequisite (environment, credentials, seed data) is in scope, and whether a spec must change.

Ask in this order: (1) planning constraints that shape everything, (2) conflicts and spec changes, (3) per-task decisions. Do not ask about anything an Approved spec already answers.

### Phase 3: Confirm and wait

Summarize compactly:

- the final task list with status (Ready / Blocked / Not approved) and order;
- every decision made, every question answered "Not decided yet" (these tasks will be **Not approved**), and every blocker;
- **every spec change** that will be made (file, item, before, after, reason);
- the coverage result.

Ask for one confirmation ("confirm" / "change something"). New questions raised by an answer are asked as choices again. Write nothing until the user confirms.

### Phase 4: Write the files

**Spec changes first.** If the confirmed plan includes spec edits, apply them before writing tasks, following the rules of the skill that owns each file, so history stays intact:

- `docs/prds/`, `docs/tdrs/`: never edit a decided file. Add a new PRD/TDR with the next number, set the old one to `Superseded by ...`, link both ways, and update the README table and pending list. A Not approved file may be approved or filled in through its own "Approving pending decisions" steps.
- `docs/ARCHITECTURE.md`: add a new ARCH rule with the next number, supersede the old row in the decision log, and update the affected sections and pending list.
- `docs/DATABASE.md`: same pattern with the next DB decision number, updating the affected tables, diagram, and decision log.
- `docs/design-system/`: update the affected files and its decision log; add a new numbered decision and supersede the old one where that folder uses numbered decisions.

If a spec change affects an existing task (in `docs/tasks/`), update that task and say so. Record every spec edit under "Spec changes" in the README and in the task that triggered it. Never edit specs silently and never edit them outside the confirmed list.

**Then the tasks.** Create `docs/tasks/` (inside the `docs/` folder at the project root; create `docs/` if it does not exist). If it exists, read it first, continue numbering after the highest number, and never overwrite existing files.

Files:

- `docs/tasks/<feature-folder>/TASK-001-short-slug.md`, `TASK-002-...`: tasks are grouped **one folder per feature**, named like the feature's file without `.md` (for example `docs/tasks/FEAT-001-borrowing/`). Tasks with no feature go in `docs/tasks/general/`. Three-digit zero-padded number, lowercase kebab-case slug that names the outcome (`user-login-form`, not `auth`). Create the folder if it does not exist. `docs/tasks/README.md` stays at the top and indexes all tasks (the checker's `organize` command moves misplaced files).
- `docs/tasks/README.md`: the fixed index (below).

Numbers are permanent. Never renumber or reuse a number, even after a task is cancelled or superseded. The execution order lives in the README, not in the numbers.

Use `references/task-template.md` for every task file and for the README. The section order and table columns are **fixed**, identical in every task and in every run, so any task or README can be read the same way.

How to fill each task depends on its source:

- **Derived**: full What / Why / How. "Planning decisions" says "Fully determined by the Approved specs listed in Sources; no options were offered."
- **Open, answered**: full What / Why / How; "Planning decisions" holds the options table for each question (exact options in order, recommended row and chosen row marked).
- **Open, "Not decided yet"**: status **Not approved**. What and Why are filled; "How" says "Not decided yet. To be planned once the open questions are approved."; the options table keeps "Not decided yet" as the choice and names the recommended option; acceptance criteria include only criteria that hold whatever the choice is, else "To be defined once the decision is approved."
- **Blocked**: What and Why are filled; "How" says "Blocked: to be planned once <blocker> is resolved." Name the exact spec, task, or external item.
- **A task that needed more than one question**: one table per question, labeled Q1, Q2.

Never invent a step, a number, a name, an option, or a choice that the specs or the user did not give.

### Phase 5: Self-check before presenting

Verify every file against `references/quality-checklist.md` and fix problems silently. Then give the user a short summary: how many tasks, the folder tree, tasks by status (Ready / Blocked / Not approved), the execution order, the pending and blocked list with what each waits for, the spec changes made, and the coverage result.

Run the checker when it is available (`spec-driven-development/scripts/sdd_check.py`, installed next to this skill): from the project root run `python3 <skills-dir>/spec-driven-development/scripts/sdd_check.py linkify`, then `check`. Fix every reported error in the files you wrote before presenting; clickable references and the rules are verified by `check`, not by eye. If the script is not available, follow `references/linking.md` and verify manually against the quality checklist.

## Execution gate

A task may be started only when its Status is **Ready**. A task is Ready only if all of these are true:

- every decision it relies on is Approved (no "Not decided yet", no open questions);
- its Blockers section says "None";
- every task it depends on is Done, or its work is explicitly allowed in parallel by the README order;
- its `Touches` is filled (paths or modules, or "None"), so parallel work can be checked;
- its acceptance criteria are complete and checkable.

If any item is false, the status is Not approved or Blocked, and nothing in the task is started, not even the parts that look clear. Say this plainly to anyone asking to start such a task and offer to resolve what is missing.

## Pausing mid-step
Only when this applies, follow "Pausing mid-step" in `references/rare-cases.md`.

## Updating an existing plan

When the user returns to a `docs/tasks/` folder, or a spec changed since the plan was written:

1. Read `docs/tasks/README.md`, the affected tasks, and the changed specs.
2. **Approve pending items**: re-ask the saved question as a choice (same options, recommendation first, plus "Not decided yet"; refresh the recommendation if the specs changed and say why), then update that task only: mark the choice, fill How and acceptance criteria, set status, set the date, and update the README (index, order, pending, coverage).
3. **Unblock**: when a blocking spec or task is resolved, re-check every task that listed it and move those that now pass the execution gate to Ready.
4. **Spec drift**: if a spec changed, find every task whose Sources include it, show what changes, and propose updates; do not edit tasks silently.
5. **Split or merge**: if a task proves too big, create new tasks for the pieces, set the old one to `Superseded by TASK-0XX, TASK-0YY`, link them both ways, and update the README. Never renumber.
6. **Status changes** (In progress, Done, Cancelled): change only when the user says so or when verified against the acceptance criteria, and update the README.

## Writing principles

- **Right-sized:** one cohesive, independently verifiable slice per task; split what is too big, merge what is too small.
- **No assumptions:** every line of How traces to an Approved spec, existing code, or a recorded user choice. If it cannot, it is a question.
- **What, Why, How:** What is the outcome (not the activity); Why names the PRD/TDR/ARCH/DB/design item that demands it; How is the ordered concrete work, using the exact paths, names, tables, tokens, and conventions of the specs.
- **Traceable:** every task lists its Sources; every Approved spec item is covered by at least one task or is explicitly out of scope in the README.
- **Testable:** acceptance criteria are Given/When/Then, checkable by someone with no extra context, with numbers and units, and cover the normal case, the boundary, and the failure case.
- **Explicit blockers:** every task states its blockers or "None". A blocker names the exact item and what is needed to clear it.
- **Stated once:** a rule or number lives in its spec; tasks link to it and never restate it in a way that could drift.
- **Specs stay the source of truth:** if a task reveals a spec problem, fix the spec through its owner's rules, then plan the task.
- **Faithful record:** the options tables show exactly what was offered and chosen; never edit them to look tidier.
- **Small and ordered:** prefer many small tasks with a clear order and dependency list over a few large ones.

## Changing decisions later

Do not edit history. When a task's decision changes, create a new task with the new plan, set the old one to `Superseded by TASK-0XX`, link both ways, and update the README. Cancelled tasks keep their number and stay in the index with status Cancelled and a one-line reason.

After any change, keep the project in sync: run `python3 <skills-dir>/spec-driven-development/scripts/sdd_check.py impact <old ID>` to list every record that references the old decision, show that list to the user, and either update the dependents through their own skills or record them as pending. Never leave stale references silently. When this skill runs under the `spec-driven-development` skill, the change flow there performs the downstream updates.
