# PRD-150: Strict mode prevents closure while a blocker remains

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-033](../features/FEAT-033-dependencies.md)
- **Related:** [PRD-319](PRD-319-r1-completion-effects.md), [PRD-101](PRD-101-status-transitions.md), [PRD-360](PRD-360-r2-blockers-follow-completion-and-reopening.md)

## Context
Some teams allow exceptions. Others require blockers to clear first.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-033-dependencies.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6309943321751-Create-Dependency-Relationships-in-tasks) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Warn before closing blocked work. Without strict mode the editor can confirm closure. With the strict ClickApp enabled reject closure until every blocker clears.

## Consequences
Resolving only one of several blockers is insufficient in strict mode.

## Acceptance criteria
- **Given** a non-strict warning, **When** the editor confirms, **Then** closure can proceed.
- **Given** the last blocker becomes Done, **When** closure is attempted, **Then** no dependency block remains.
- **Given** strict mode and one unresolved blocker, **When** closure is attempted, **Then** the task stays open.
