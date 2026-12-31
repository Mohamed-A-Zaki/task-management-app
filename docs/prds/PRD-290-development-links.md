# PRD-290: Development references follow repository visibility

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-057](../features/FEAT-057-connected-tools.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-329](PRD-329-r1-access-recheck.md), [PRD-334](PRD-334-r1-task-identifiers.md)

## Context
An issue reference can reveal a private repository. Matching identifiers need an unambiguous scope.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/12103076840087-Integrations-embeds-and-links-in-tasks). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Link GitHub or GitLab commits, branches and pull or merge requests from explicitly connected repositories to uniquely matched task IDs. Refresh development status from provider events without changing the task status. Reject ambiguous references and remove unavailable previews. Unlinking never changes source history. Jira remains an import path only.

## Consequences
Repository access is checked separately for each reader.

## Acceptance criteria
- **Given** a linked pull request merges, **When** an eligible user opens the task, **Then** the reference shows merged without closing the task.
- **Given** an identifier is ambiguous, **When** an association is proposed, **Then** nothing is attached automatically.
- **Given** a repository is private to another team, **When** a task reader opens it, **Then** no repository metadata appears.
