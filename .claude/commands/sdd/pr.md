---
description: Ship the current code changes: new branch, commit, push, pull request, merge, then delete the branch (with checks and safety rules)
argument-hint: [plan] [branch-name] [--squash | --merge | --rebase] [--no-merge]
disable-model-invocation: true
allowed-tools: Bash(git status *) Bash(git diff *) Bash(git log *) Bash(git branch *) Bash(git fetch *) Bash(gh --version) Bash(gh auth status) Bash(gh repo view *) Bash(gh pr view *) Bash(gh pr checks *) Bash(python3 .claude/skills/spec-driven-development/scripts/sdd_check.py *)
---

# /sdd:pr

Take the current uncommitted changes (or the commits on the current feature branch) through: **branch -> commit -> push -> pull request -> merge -> delete the branch**. Arguments: `$ARGUMENTS`. `plan` only prints what would happen and changes nothing. A bare word is the branch name. The merge method is `--squash` (default), `--merge`, or `--rebase`. `--no-merge` stops after the pull request is created. Talk to the user in their language.

## Hard rules
- Never force push, never use `--no-verify`, never skip hooks, never use `gh pr merge --admin`, never push to the default branch, never delete a branch other than the one this command used.
- Stop at the first failure and report it; do not work around it. Never bypass required reviews or failing checks.
- Never commit secrets or unrelated files (`.env*`, keys, credentials, tokens, build output, large binaries).
- Every question to the user is a multiple-choice question with a recommended option first and a last option "Not decided yet".

## Steps
1. **Preconditions.** A git repository with an `origin` remote; `gh auth status` succeeds; find the default branch (`gh repo view --json defaultBranchRef`). Nothing to ship (no changes and no unpushed commits): say so and stop.
2. **Gather.** `git status --short`, `git diff --stat`. When `docs/` exists, list the task files that changed (`docs/tasks/**/TASK-*.md`): their IDs, statuses, and `Issue:` numbers.
3. **Checks before anything leaves the machine.** Run the project's own verification commands (tests, lint, type check, build, as defined in the TDRs, `AGENTS.md`, or the package scripts; never invent a command: if they are unknown, ask) and, when `docs/` exists, the checker's `check`. Any failure stops the command. In `plan` mode, only list what would run.
4. **Safety review of the files.** List what will be committed; refuse the files named in the hard rules and ask what to do with anything suspicious.
5. **Branch.** On the default branch: create a new branch from it (the given name, else `task-NNN-slug` for one task, `feat-<slug>` for a feature, `chore-<slug>` otherwise). Already on another branch: use that branch; do not create another.
6. **Commit.** Stage the reviewed files by path, and commit with a Conventional Commits message (`type(scope): subject`) whose body lists the tasks (`TASK-NNN`) and references their issues (`Refs #N`).
7. **Push.** `git push -u origin <branch>`.
   Follow [task delivery](../../../docs/TASK-DELIVERY.md) before opening the PR. Verify branch CI, record closure evidence and verify any follow-up push.
8. **Pull request.** `gh pr create --base <default> --head <branch> --title ... --body-file <temporary file>`. The body: a short summary, the tasks with their acceptance-criteria verification from their Implementation records, the checks that ran, `Closes #N` for each Done task that has an issue, and `Part of #N` for its feature issue. Print the PR URL. With `--no-merge`, stop here.
9. **Review and verify.** Run `sdd-code-review` on the PR diff. Verify the current head's checks and approvals. Stop on blocking findings, failures or missing required reviews. Recheck after any update.
10. **Merge.** `gh pr merge <n> --squash --delete-branch` (or the chosen method). A merge conflict stops the command: report it and suggest the rebase; never resolve conflicts silently.
11. **Cleanup.** `git switch <default>`, `git pull --ff-only`, `git fetch --prune`; delete the local branch if it still exists (`git branch -d`); confirm the remote branch is gone.
12. **After.** When `docs/` exists run `check`. If `docs/tracker.md` is enabled, suggest `/sdd:tracker sync`; merged PRs close their issues, so a task that is not Done will show as DRIFT until it is verified.
13. **Report** in a few lines: PR URL, merge method and commit, branch deleted, tasks shipped, anything left.
