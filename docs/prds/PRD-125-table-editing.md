# PRD-125: Table edits validate each task field

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-022](../features/FEAT-022-table.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-093](PRD-093-task-dates.md)

## Context
A grid can speed up corrections. Field rules must be consistent across views.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-022-table.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Authorized users edit supported cells inline using the underlying task field's permissions and validation. Column calculations summarize compatible values in the visible result set.

## Consequences
Changing a filter changes the calculated population.

## Acceptance criteria
- **Given** numeric values 2 and 3, **When** a sum is requested, **Then** the result is 5.
- **Given** only the row containing 3 remains visible, **When** the sum is recalculated, **Then** it is 3.
- **Given** an invalid date edit, **When** the user commits the cell, **Then** the previous date remains.
