# PRD-377: External writes follow destination validation

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R4
- **Feature:** [FEAT-056](../features/FEAT-056-developer-access.md)
- **Related:** [PRD-333](PRD-333-r1-creation-validation.md), [PRD-347](PRD-347-r2-field-enforcement.md), [PRD-189](PRD-189-developer-authorization.md), supersedes [PRD-219](PRD-219-creation-validation.md), [PRD-254](PRD-254-field-enforcement.md) for R4

## Context
Ordinary Lists allow rapid capture. Required fields add conditions for certain destinations.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Validate task creation and closure for APIs, integrations and conversions from messages or canvases. Apply title, authority, type and current required-field rules before commit.

## Consequences
Field validation is independent of the originating service.

## Acceptance criteria
- **Given** a valid authorized creation arrives, **When** the destination accepts it, **Then** one task is created.
- **Given** zero is a valid required number, **When** the API submits it, **Then** the value passes.
- **Given** a connector omits a required field, **When** closure is attempted, **Then** the task stays open.
