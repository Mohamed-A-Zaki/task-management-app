---
description: Show which tasks can be worked on at the same time, as waves (tasks with finished dependencies that do not share files). A report only: it starts nothing
argument-hint: [FEAT-NNN]
disable-model-invocation: true
allowed-tools: Bash(python3 .claude/skills/spec-driven-development/scripts/sdd_check.py parallel) Bash(python3 .claude/skills/spec-driven-development/scripts/sdd_check.py parallel *)
---

# /sdd:parallel

Tell the user which tasks can be worked on at the same time. Arguments: `$ARGUMENTS` (optionally a feature, `FEAT-NNN`, to limit the report to its tasks). Talk to the user in their language.

This command **only reports**. It does not start tasks, create branches, worktrees, sessions, or threads, does not reserve or claim anything, does not change any status or file, and does not implement anything.

## Steps
1. From the project root run `python3 .claude/skills/spec-driven-development/scripts/sdd_check.py parallel $ARGUMENTS`. If Python or the checker is missing, say so and do the same by hand from `docs/tasks/README.md` and each Ready task's `Depends on` and `Touches` header, with the rules below.
2. Present the result briefly, in waves:
   - **Running now:** tasks already In progress and the paths they touch.
   - **Wave 1 (can start now):** the tasks listed under *Together* can be worked on at the same time. Tasks under *Separately* share files with that set, so they go one at a time. A task that shares files with a running task starts after it finishes.
   - **Wave 2, 3, ... (after the previous wave is Done):** tasks that wait for dependencies.
   - **Not ready:** tasks that are Blocked or Not approved, or depend on tasks that are not Ready, with the reason.
   Use task IDs with a few words of title where it helps; do not paste the task files.
3. Finish with one line: to implement a task, say `implement TASK-NNN` or explicitly request a [shared checkout batch](../../../docs/TASK-DELIVERY.md#parallel-tasks) by task ID.

## Rules for "can run together"
- Every dependency of the task is Done (or finished in an earlier wave).
- The `Touches` paths of the tasks do not overlap (a path and a folder that contains it overlap; `None` overlaps nothing; an empty `Touches` is unknown and is treated as overlapping).
- Statuses and dependencies come from the files at the moment the command runs.
