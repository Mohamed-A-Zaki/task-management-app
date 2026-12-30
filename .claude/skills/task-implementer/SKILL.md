---
name: "task-implementer"
description: Implement ONE planned task from a project's `docs/tasks/` folder (made by task-planner), following its What / Why / How, the PRDs, TDRs, docs/ARCHITECTURE.md, docs/DATABASE.md and docs/design-system/. Checks the execution gate first (Ready, no blockers, no open questions, dependencies done), asks choice questions instead of assuming, stays inside the task's scope, verifies every acceptance criterion, then records the result and updates the task status and docs/tasks/README.md. Use after task-planner, when the user says to implement, execute, or start a specific task (e.g. TASK-004) or "the next ready task".
---

# Task Implementer

Take one planned task and turn it into working, verified code. The task is the contract: its What, Why, How, and acceptance criteria were agreed with the user, so the job is to deliver exactly that, prove it works, and record what happened. This skill never decides product, technical, structure, schema, or design questions on its own. When reality does not match the plan, it stops and asks.

## Language

- Talk to the user in the language they write in (including dialects, e.g. Egyptian Arabic).
- Write code, comments, commit-style notes, and every file in English unless the project's specs say otherwise (UI strings follow the PRDs and i18n rules in the TDRs/design system).

## Scope

- Code, tests, and configuration go in the **project root**, in the places `docs/ARCHITECTURE.md` defines. The `docs/` folder holds specs and the plan only: never put application code there, and the only `docs/` files this skill edits are the task file and `docs/tasks/README.md`.
- **Kinds:** this skill implements `Build` and `Fix` tasks. A `Refactor` task is executed by `sdd-refactor` (hand it over, do not implement it here).
- **CLI first.** Scaffolding, dependency installation, and anything a tool can generate are done by running the tool's own CLI (the command in the task's How, from the TDRs), never by hand-writing the files it creates. Use non-interactive flags. If a command can only run interactively or fails, stop and ask the user as a choice; do not recreate its output by hand. Add dependencies with the package manager's CLI (not by editing the dependency list), add library components with the library's CLI, and create migrations, modules, and stubs with the framework's generators. Record the exact command and the CLI version in the Implementation record. Hand-write only what the CLI cannot generate.
- **One task per run.** If the user asks for several, do them one after another, each with its own gate, implementation, verification, and record. Never merge tasks or implement a neighbor's work "while you are there".
- The task's **Out of scope** line is binding.
- Changes to specs, to the task's How, or to other tasks are **not** made here silently. See "When the plan does not match reality".
- No commits, pushes, branches, deployments, or destructive commands (deleting files, resetting, dropping data) unless the user asks for them or the task's How says so explicitly.

## Inputs (lean)

This skill runs on its own: do not load the orchestrator skill or `steps.md` to implement a task.

1. Pick the task from `docs/tasks/README.md`.
2. Run `python3 <skills-dir>/spec-driven-development/scripts/sdd_check.py context TASK-NNN`. It prints the task, the cited spec sections, the architecture rules, and what the dependencies built, taken live from the specs. Do not also open those files.
3. Open a full spec file only when the output is not enough, and only the part needed (without the script, read the task and the Sources it cites).
4. Read the existing code in the areas the task touches.
5. UI task: open the prototype file of each cited `SCR-NNN` and match its layout, states, and flow with the project's real components. An unapproved screen fails the gate.

If `docs/tasks/` or the chosen task does not exist, stop and point the user to `task-planner`.

## Workflow

Follow these phases in order.

### Phase 0: Pick the task

- If the user names a task (`TASK-004`, "the login task"), use it. If the name matches more than one task, ask which, as a choice.
- If the user says "next" or gives no task, take the first **Ready** task in the README's execution order and say which one you picked and why, then continue unless the user objects.

### Phase 1: Execution gate

The task may be implemented only if **all** are true:

- Status is **Ready** (or **In progress**, to resume; see below).
- **Blocked by** says "None", and every decision it relies on is Approved in the specs.
- **Open questions** says "None" and its Planning decisions contain no "Not decided yet".
- Every task in **Depends on** is **Done** (or the README order explicitly allows parallel work).
- Its acceptance criteria are complete.

Also re-check that the Sources are still Approved and unchanged since the task's date. If a spec was superseded or changed after the task was planned, the plan may be stale.

If any item fails, **do not start any part of the task**, not even the parts that look clear. Tell the user exactly what is missing (the item and what clears it) and offer the next step: `task-planner` to resolve or approve it, or another Ready task to implement now. Do not change the task's status.

### Phase 2: Pre-flight against reality

Compare the plan with the real project before writing code. Use `references/implementation-checklist.md` (Pre-flight). Look for:

- Files, modules, tables, or tokens the How names that do not exist, or exist differently.
- Existing code that already does part of the task, or conflicts with it.
- A How step that breaks an docs/ARCHITECTURE.md dependency rule, a TDR, or the design system.
- Anything the How leaves open that you would have to guess (names, values, behavior, library versions, error messages, edge cases).
- A missing tool or access (cannot run the project, tests, or install what the TDRs require).

Anything that is not settled by the task, an Approved spec, the existing code, or a recorded user choice is a **question, never an assumption**. See the next section.

If there are no questions, show a plan of a few lines (task ID, files you expect to create or change, the steps from How, the checks you will run) and continue without waiting; the task was already approved. If there are questions, ask them first and wait.

### When the plan does not match reality

Stop before changing anything that depends on the mismatch, and ask. Each question is a **multiple-choice question**:

1. One short, concrete sentence naming the task step, spec item, or file affected.
2. 2-3 mutually exclusive, realistic options. Put your **recommended option first**, marked "(Recommended)", with a short reason tied to the specs.
3. **Always add a last option: "Not decided yet"** (shown in the user's language when chatting). At most 3 real options plus this one.
4. The user can always type a different answer.

Delivery: use an interactive choice tool if one exists (e.g. `ask_user_input_v0`), in rounds of up to 3 related questions; otherwise print them as `### Q1 ... - A) ... (Recommended) - B) ... - C) Not decided yet` so the user can reply "1A, 2B".

How each answer is handled:

- **The plan is wrong or incomplete but the specs are fine** (a path changed, a step is missing): the user's choice is recorded under Deviations in the Implementation record and the work continues. Update the task's How only if the user chooses to.
- **A spec must change** (new rule, conflict, missing decision): do not edit the spec here and do not code around it. Tell the user, set the task to **Blocked** with the exact blocker, update `docs/tasks/README.md`, and send them to `task-planner`, which owns spec edits and re-planning. Any work already finished that does not depend on the gap may stay, and is listed in the record.
- **"Not decided yet"**: the affected part is not implemented. Implement only what does not depend on it, if that part is independently valuable and inside the task's Out-of-scope rules; otherwise stop. The task stays **In progress** (or becomes **Blocked**), never Done.

### Phase 3: Implement

1. Set the task Status to **In progress** and update the README index row.
2. Follow the How steps **in order**, using the exact paths, names, tables, tokens, and conventions from the specs. Respect docs/ARCHITECTURE.md placement, naming, and dependency rules; the TDR-chosen libraries and versions; the docs/DATABASE.md schema; and the design-system tokens and components. Do not substitute a library, pattern, or structure because you prefer it.
3. Install or add only what the TDRs and the How call for.
4. Keep the diff minimal and local to the task: no drive-by refactors, renames, formatting sweeps, or "while I am here" fixes. If you find something else that needs doing (a bug, a missing prerequisite, an improvement), write it down as a **follow-up** for the record. Do not do it, do not create tasks here; the user can send follow-ups to `task-planner`.
5. Write the tests the TDRs call for and the acceptance criteria need. Every acceptance criterion must have a check that proves it (automated test where the TDRs set up testing, otherwise a concrete manual check with exact steps).
6. Match the project's existing code style and tooling configuration; run the formatter, linter, and type check that the TDRs define.

If the code environment is unavailable (no file access or no way to run anything), say so plainly. Produce the code as files the user can place and mark verification as not performed (see Phase 4).

**Fix tasks.** Reproduce first: write the regression test from the task's first acceptance criterion and run it to confirm it fails for the reported reason. If it passes, stop: the defect is not reproduced, and the task is Blocked with that finding. Then make the smallest change that fixes it, confirm the regression test passes, and confirm the original task's criteria still pass. If the root cause turns out to be in a spec (the code does what the spec says), stop and go to "When the plan does not match reality": a spec change comes first.

### Phase 4: Verify

Run `sdd_check.py tests TASK-NNN` and execute exactly the commands it prints: the task's Risk level in `docs/QUALITY.md` decides how much to run. Do not run the full suite for a task. If the change touches code shared with other features, treat it as High. Keep output small (quiet reporter, show only failures). Then go through **every acceptance criterion** one by one and record evidence (test name and result, command output, or manual check steps and observed result). Include the boundary and failure criteria, not only the happy path.

High risk: after your own checks pass, run the `sdd-qa` and `sdd-reviewer` agents with the task ID; where agents are not available, say so and recommend a review in a new session. Fix findings inside the task's scope before marking it Done.

Rules:

- Report results as they are. Never mark a criterion passed without running its check, and never describe a failure as a pass.
- If a check fails, fix the cause inside the task's scope and re-run. If the cause is outside the scope or in a spec, go to "When the plan does not match reality".
- A task is **Done** only when every acceptance criterion has a recorded, passing check. If anything could not be run, the task stays **In progress** with "Awaiting verification: <what and why>", and you tell the user exactly what to run.

### Phase 5: Record and update

1. Append an **Implementation record** to the end of the task file, using `references/implementation-record.md` (fixed structure). Do not edit the task's What, Why, How, or acceptance criteria. If the user chose to correct the How, change it and say so under Deviations.
2. Set the task Status: **Done** (all criteria verified), **In progress** (partial or awaiting verification), or **Blocked** (stopped on a spec or external blocker, with the exact item in "Blocked by"). Update the date.
3. Update `docs/tasks/README.md`: the index row; the pending/blocked section if the state changed; and **unblock dependents**: for every task that listed this one in Depends on, check whether it now passes the gate and, if only this dependency was missing, say so. Moving those to Ready is allowed only when their Blocked by and Open questions are also clear; otherwise leave them and report why.
4. Do not touch any other task, spec, or file outside the task's scope, apart from the code the task requires.
5. Run the checker when it is available: `python3 <skills-dir>/spec-driven-development/scripts/sdd_check.py linkify`, then `check`, and fix every error in the task file and README you edited (Done tasks need a complete Implementation record; statuses must match the README).

### Phase 6: Report

Give the user a short summary: task ID and title, final status, files created or changed (grouped), the acceptance criteria with pass/fail, deviations and the choices that caused them, follow-ups found, what to run if verification is pending, and the next Ready tasks from the README order. For a Done task, mention that `sdd-code-review` can review it (say "review TASK-NNN").

## Pausing mid-task
Only when this applies, follow "Pausing mid-task" in `references/rare-cases.md`.

## Resuming a task
Only when this applies, follow "Resuming a task" in `references/rare-cases.md`.

## Writing principles

- **The task is the contract:** deliver what its What says, nothing less and nothing more.
- **No assumptions:** if the plan, specs, code, and the user's recorded choices do not answer it, ask.
- **Specs outrank code, tasks outrank preference:** follow the TDRs, docs/ARCHITECTURE.md, docs/DATABASE.md, and design system exactly; deviations need the user's explicit choice and are recorded.
- **Small diff:** touch only what the task needs; list everything else as follow-ups.
- **Proof before done:** each acceptance criterion has a recorded, passing check.
- **Honest status:** Done means verified. Anything less is In progress or Blocked, with the reason.
- **Faithful record:** the Implementation record states what was actually done and run, including failures and deviations.
- **Reversible:** no destructive or irreversible action without being asked.
