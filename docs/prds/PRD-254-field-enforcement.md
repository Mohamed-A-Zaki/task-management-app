# PRD-254: Field enforcement covers every path to Closed

- **Status:** Superseded by [PRD-347](PRD-347-r2-field-enforcement.md)
- **Release successors:** R2 [PRD-347](PRD-347-r2-field-enforcement.md), R3 [PRD-376](PRD-376-r3-automated-task-writes-enforce-current-field-rules.md), R4 [PRD-377](PRD-377-r4-external-writes-follow-destination-validation.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-031](../features/FEAT-031-field-definitions.md)
- **Related:** [PRD-099](PRD-099-closed-status.md), [PRD-101](PRD-101-status-transitions.md), [PRD-112](PRD-112-bulk-updates.md), [PRD-145](PRD-145-required-fields-by-type.md), [PRD-146](PRD-146-field-lifecycle.md), [PRD-219](PRD-219-creation-validation.md)

## Context
Tasks can predate a new requirement. A type-dependent value may be missing when a batch runs.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/30407234676887-Make-Custom-Fields-required). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
On Business or higher full managers can mark an applicable field required. Check existing tasks before every transition into Closed, including completion actions, moves, bulk, API and automation. A newly required field does not reopen closed history. Reject invalid conversions or changes to a field that would silently lose values. Preserve explicit false and numeric zero. Do not treat whitespace as a supplied text value.

## Consequences
The local closure policy supplements creation validation.

## Acceptance criteria
- **Given** a newly required field is blank, **When** an automation closes an old task, **Then** the task remains open with a validation outcome.
- **Given** a valid zero and false are present, **When** completion runs, **Then** both values count.
- **Given** a type change would discard existing data, **When** conversion runs, **Then** the old definition remains.
