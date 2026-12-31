# PRD-232: Assigned comment resolution follows current participants

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-016](../features/FEAT-016-task-discussions.md)
- **Related:** [PRD-051](PRD-051-team-assignments.md), [PRD-110](PRD-110-incomplete-warning.md), [PRD-115](PRD-115-assigned-comments.md)

## Context
A completed request may need follow-up. Resolution should retain the discussion.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6311126397591-Assign-comments). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
A current commenter who is the author, assignee or active member of the assigned Team can resolve or reopen the action. Full editors may also do so. Record actor and time. An authorized task editor may reassign an orphaned action. Reopening restores outstanding counts and closure warnings without changing task status.

## Consequences
Former participants cannot act on old assignments.

## Acceptance criteria
- **Given** a Team assignee resolves, **When** the thread opens, **Then** it shows resolver and time.
- **Given** the author reopens, **When** the check runs, **Then** one outstanding action returns.
- **Given** a removed teammate, **When** they attempt resolution, **Then** the assignment stays open.
