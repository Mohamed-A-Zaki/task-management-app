# PRD-263: Import reruns reconcile against the original source records

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-040](../features/FEAT-040-data-import.md)
- **Related:** [PRD-102](PRD-102-move-status-mapping.md), [PRD-161](PRD-161-import-mapping.md), [PRD-162](PRD-162-project-migration.md), [PRD-333](PRD-333-r1-creation-validation.md), [PRD-375](PRD-375-r2-destination-fields-apply-after-defaults-and-mapping.md)

## Context
Different providers encode people and dates differently. A partial rerun can multiply successful rows.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6310834724247-Use-the-Spreadsheets-Importer). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
For CSV, Trello, Asana, Jira and ClickUp preview source identity, target List, exact verified email matches, date format and zone, status map, field types, parent links and attachment eligibility. Require explicit resolution for ambiguous dates, required people and statuses. Process parents before descendants and scan files. On rerun of the same source batch in the same destination skip prior successes, retry corrected failures and report imported, duplicate, skipped and failed rows separately.

## Consequences
An inaccessible source row cannot leak its title.

## Acceptance criteria
- **Given** a partially successful batch, **When** the same batch reruns with one corrected row, **Then** only that row is newly imported.
- **Given** a parent cannot be created, **When** its children are processed, **Then** they remain skipped with a parent reason.
- **Given** a source permission lapses, **When** import runs, **Then** protected work is skipped without private text.
