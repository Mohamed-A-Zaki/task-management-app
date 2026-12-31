# PRD-237: Board capacity counts only visible cards

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-020](../features/FEAT-020-board.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-122](PRD-122-board-groups.md), [PRD-123](PRD-123-board-wip.md)

## Context
A hidden card could leak through a total. Two editors can move cards at once.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6304619369623-Work-in-Progress-Limits). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Count each visible task once in its actual column for the current Board filters. Recompute after each accepted move, including concurrent moves. Hide incompatible drop targets for disabled grouping fields and reject stale drops without changing the task.

## Consequences
A WIP warning remains advisory and audience-specific.

## Acceptance criteria
- **Given** two cards arrive at a column one below its limit, **When** both moves finish, **Then** the excess is one.
- **Given** a hidden card exists, **When** a restricted reader opens the Board, **Then** neither count nor warning reveals it.
- **Given** the grouping tool switches off mid-drag, **When** the drop runs, **Then** no field changes.
