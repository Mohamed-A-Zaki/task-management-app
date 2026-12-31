# PRD-126: Table CSV exports respect the visible selection

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-022](../features/FEAT-022-table.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md)

## Context
Users take filtered results into other tools. Private records must stay outside the file.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-022-table.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
CSV export includes the visible columns and matching rows that the requester can currently read.

## Consequences
A saved view cannot retain access after revocation.

## Acceptance criteria
- **Given** a filtered table, **When** the user exports CSV, **Then** only matching rows appear.
- **Given** a hidden column, **When** the user exports, **Then** its values are absent.
- **Given** access lost since loading, **When** the user exports, **Then** the restricted record is absent.
