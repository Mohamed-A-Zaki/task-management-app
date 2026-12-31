# PRD-122: Moving a Board card updates its grouping value

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-020](../features/FEAT-020-board.md)
- **Related:** [PRD-101](PRD-101-status-transitions.md), [PRD-054](PRD-054-permission-levels.md)

## Context
Cards represent tasks. Their column reflects the selected grouping field.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-020-board.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6304619369623-Work-in-Progress-Limits) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Dragging an editable card to another valid group updates the corresponding field and reflects the new value in other views. Status groups use the effective workflow.

## Consequences
A failed change leaves the card in its original group.

## Acceptance criteria
- **Given** a Board grouped by status, **When** a card moves to Active, **Then** the task shows the selected Active status.
- **Given** a priority Board, **When** a card moves to High, **Then** only priority changes.
- **Given** a read-only card, **When** a viewer drags it, **Then** the card stays put.
