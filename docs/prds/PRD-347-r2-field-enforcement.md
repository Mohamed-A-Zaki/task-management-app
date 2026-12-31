# PRD-347: Required fields guard each eligible transition to Closed

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-031](../features/FEAT-031-field-definitions.md)
- **Related:** [PRD-099](PRD-099-closed-status.md), [PRD-101](PRD-101-status-transitions.md), [PRD-112](PRD-112-bulk-updates.md), [PRD-145](PRD-145-required-fields-by-type.md), [PRD-146](PRD-146-field-lifecycle.md), [PRD-333](PRD-333-r1-creation-validation.md), supersedes [PRD-254](PRD-254-field-enforcement.md) for R2

## Context
Tasks can predate a new requirement. A type-dependent value may be missing when a batch runs.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Business and higher full managers may require applicable fields. Validate existing tasks before closure, including completion actions, moves and bulk edits. Newly required fields do not reopen history. Reject incompatible conversions that lose values. Explicit false and zero are supplied values. Blank text is missing.

## Consequences
Existing work stays visible when its type gains a required field.

## Acceptance criteria
- **Given** a valid zero and false are present, **When** completion runs, **Then** both values count.
- **Given** a type change would discard existing data, **When** conversion runs, **Then** the old definition remains.
- **Given** an older open task lacks a required field, **When** a bulk close runs, **Then** it stays open.
