---
description: Mirror the docs/ epics, features, and tasks to GitHub issues and sub-issues with the gh CLI, keep them in sync, and import issues created outside the plan
argument-hint: setup | sync | status | intake
disable-model-invocation: true
allowed-tools: Bash(gh --version) Bash(gh auth status) Bash(gh repo view *) Bash(gh issue list *) Bash(gh issue view *) Bash(python3 .claude/skills/spec-driven-development/scripts/sdd_check.py *)
---

# /sdd:tracker

Mirror the project's hierarchy to GitHub: **epics contain features, features contain tasks**, as issues and sub-issues. Run only what the user asked: `$ARGUMENTS` (`setup`, `sync`, `status`, or `intake`; no argument means `status`). Talk to the user in their language; issue titles and bodies are in English.

The files in `docs/` are the source of truth; GitHub is a mirror. The checker does the deterministic work (`.claude/skills/spec-driven-development/scripts/sdd_check.py`, run from the project root): `tracker --json` (the desired issues), `tracker-diff <file>` (the actions to reach them), `set-issue <ID> <n>` (record an issue number in the record and the README `Issue` column), `labels` (the label scheme), `check`, `index`. Read `.claude/skills/spec-driven-development/references/github/gh-commands.md` for the exact `gh` commands, `labels.md` for the labels, and `tracker-config.md` for `docs/tracker.md`. Never invent a `gh` flag: verify with `gh issue create --help`.

## Rules
- Never delete issues, labels, or repositories. Never close, reopen, or re-parent an issue against what its record says without the user's choice.
- Never put secrets or environment values in an issue. Never ask for a token: authentication is `gh auth login`.
- Do not edit specs or tasks. This command writes only `docs/tracker.md` and, through `set-issue`, a record's `Issue` line and the README `Issue` column.
- Every question to the user is a multiple-choice question: 2-3 real options with the recommended one first, plus a last option "Not decided yet".

## setup (once per project)
1. `gh --version` (native sub-issues need gh 2.94.0 or newer: `gh issue create --help | grep -- --parent`; otherwise use the `api` mode, then `tasklist`, and say which). `gh auth status` must succeed, else tell the user to run `gh auth login` and stop.
2. `gh repo view --json nameWithOwner,defaultBranchRef,hasIssuesEnabled,url`. No GitHub remote or Issues disabled: say so and stop. Confirm the repository as a choice (A: use it (Recommended); B: another one; C: Not decided yet). Never create a repository.
3. Create the labels from `sdd_check.py labels` (`gh label create ... --force`).
4. Write `docs/tracker.md` from `tracker-config.md`.
5. Dry run: fetch the issues, run `tracker-diff`, show how many issues would be created, and ask: A) create them now (Recommended); B) not yet; C) Not decided yet. Continue only on A.

## sync
1. `gh issue list --state all --limit 1000 --json number,title,state,labels,body,url,stateReason,parent > <temporary file outside the project>` (drop `parent` if this gh version rejects it).
2. `sdd_check.py tracker-diff <file>`. Actions: CREATE, UPDATE, LINK, PARENT, DRIFT, MISSING, ORPHAN, IMPORT.
3. The first sync, and any sync that creates more than ten issues, is confirmed with the user first. DRIFT, MISSING, ORPHAN, and IMPORT always need a decision (below).
4. Apply in order (epics, features, tasks): CREATE with `gh issue create --title ... --body-file ... --label ... [--parent n]`, then `set-issue`, then refresh `tracker --json` so children see their parent's number; UPDATE with `gh issue edit`; close Done records with a comment summarizing the Implementation record (`gh issue close n --reason completed`); close Cancelled or Superseded records with `--reason "not planned"`; LINK with `set-issue`; PARENT with `gh issue edit n --parent p`. Go sequentially; on a rate limit, stop and report (re-running is safe).
5. Run `tracker-diff` again (expect "In sync"), then `check` and `index`. Report counts and the links of new epics and features.

Decisions (always as choices): DRIFT (closed on GitHub but the record is not Done): A) reopen the issue (Recommended); B) verify the work through `task-implementer` and mark the task Done; C) Not decided yet. MISSING (issue number gone): A) recreate it (Recommended); B) clear the link (`set-issue <ID> --clear`); C) Not decided yet. ORPHAN (marker without a record): A) close as not planned with a comment (Recommended); B) leave it; C) Not decided yet.

## status
Fetch and diff as in sync, then report only counts and the decisions waiting. Apply nothing.

## intake
For each IMPORT issue (an open issue created outside the plan: a bug report, a failing test, a review finding): read its title, body, and labels, and run the triage of the `spec-driven-development` skill (defect, spec gap, works as specified, new requirement, structure problem). The route creates a Fix task, a spec change or addition, or a Refactor task; the planner cites the issue in the task's Why (`Reported in #31`). Then adopt the existing issue (`set-issue <TASK-ID> <n>`, no duplicate), comment "Triaged as TASK-NNN" once, and let the next sync rewrite its body and labels. Issues to ignore get the label `sdd:ignore`.
