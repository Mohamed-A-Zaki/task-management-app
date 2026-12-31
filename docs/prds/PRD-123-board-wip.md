# PRD-123: Board columns signal excess work in progress

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-020](../features/FEAT-020-board.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md)

## Context
A busy column can mask a bottleneck. Teams need a visible threshold.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-020-board.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6304619369623-Work-in-Progress-Limits) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
A configured column compares its current work count with its WIP limit. Exceeding the limit displays a warning without preventing the move.

## Consequences
Returning to the limit clears the warning.

## Acceptance criteria
- **Given** a limit of three, **When** a third card arrives, **Then** no excess is indicated.
- **Given** three cards at capacity, **When** a fourth arrives, **Then** the move succeeds and the warning appears.
- **Given** an over-limit column, **When** its count returns to capacity, **Then** the warning clears.
