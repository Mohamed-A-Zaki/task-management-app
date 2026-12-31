# PRD-161: CSV import previews mapped data before creation

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-040](../features/FEAT-040-data-import.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-333](PRD-333-r1-creation-validation.md), [PRD-375](PRD-375-r2-destination-fields-apply-after-defaults-and-mapping.md)

## Context
Incoming columns may differ from task fields. Errors should be traceable to their rows.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-040-data-import.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310834724247-Use-the-Spreadsheets-Importer) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Map CSV columns to supported fields, preview mapped rows before confirmation and report import errors by source row. Invalid rows cannot create malformed tasks.

## Consequences
Cancelling preview leaves the destination unchanged.

## Acceptance criteria
- **Given** mapped titles, **When** the user confirms valid rows, **Then** tasks appear with mapped titles.
- **Given** a preview, **When** the user cancels, **Then** no rows are imported.
- **Given** a missing title, **When** the row is processed, **Then** the report identifies that row.
