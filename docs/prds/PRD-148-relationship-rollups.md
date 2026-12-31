# PRD-148: Rollups summarize readable related values

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-032](../features/FEAT-032-calculated-fields.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md)

## Context
Tasks can relate to tasks and Docs. Relationships need not imply blocking.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-032-calculated-fields.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6304528030743-Intro-to-Relationships) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Users can link accessible tasks and Docs without creating dependencies. A rollup derives values from compatible related fields visible to the reader.

## Consequences
Aggregates cannot expose a private related value.

## Acceptance criteria
- **Given** two visible linked costs of 4 and 6, **When** a sum is displayed, **Then** the total is 10.
- **Given** one link is removed, **When** the sum refreshes, **Then** only the remaining cost contributes.
- **Given** a related item becomes private, **When** a former reader opens the rollup, **Then** its value is excluded.
