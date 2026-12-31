# PRD-149: Blocking relationships must stay acyclic

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-033](../features/FEAT-033-dependencies.md)
- **Related:** [PRD-319](PRD-319-r1-completion-effects.md), [PRD-360](PRD-360-r2-blockers-follow-completion-and-reopening.md)

## Context
An upstream delay affects downstream work. Waiting chains cannot return to their starting task.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-033-dependencies.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6309943321751-Create-Dependency-Relationships-in-tasks) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
A task waiting on another appears as blocked by it, and the other shows the reciprocal blocking relationship. Reject self-links and any link that closes a cycle.

## Consequences
Ordinary reference links remain separate.

## Acceptance criteria
- **Given** A waits on B, **When** B opens, **Then** it shows that it blocks A.
- **Given** one task, **When** it is linked to itself as a blocker, **Then** the link is rejected.
- **Given** A waits on B and B waits on C, **When** C is made to wait on A, **Then** no cycle is created.
