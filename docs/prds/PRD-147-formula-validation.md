# PRD-147: Formulas cannot reference themselves through any chain

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-032](../features/FEAT-032-calculated-fields.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md)

## Context
Calculated values may depend on other fields. A cycle would prevent a stable result.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-032-calculated-fields.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6304528030743-Intro-to-Relationships) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Formula fields support arithmetic, date and text functions and IF conditions. Reject direct and indirect circular references before saving.

## Consequences
An invalid expression leaves the previous definition intact.

## Acceptance criteria
- **Given** a quantity of 3 and price of 4, **When** multiplication runs, **Then** the value is 12.
- **Given** a boolean condition changes, **When** IF recalculates, **Then** the matching branch is used.
- **Given** A references B, **When** B is changed to reference A, **Then** the edit is rejected.
