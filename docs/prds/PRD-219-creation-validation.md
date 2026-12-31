# PRD-219: Every creation path validates the destination task type

- **Status:** Superseded by [PRD-333](PRD-333-r1-creation-validation.md)
- **Release successors:** R1 [PRD-333](PRD-333-r1-creation-validation.md), R2 [PRD-375](PRD-375-r2-destination-fields-apply-after-defaults-and-mapping.md), R3 [PRD-376](PRD-376-r3-automated-task-writes-enforce-current-field-rules.md), R4 [PRD-377](PRD-377-r4-external-writes-follow-destination-validation.md), R5 [PRD-378](PRD-378-r5-assistant-created-work-passes-ordinary-validation.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-060](PRD-060-primary-list-access.md), [PRD-090](PRD-090-task-description.md), [PRD-145](PRD-145-required-fields-by-type.md), [PRD-158](PRD-158-form-submission.md), [PRD-161](PRD-161-import-mapping.md), [PRD-176](PRD-176-automation-scope.md), [PRD-180](PRD-180-message-task.md), [PRD-183](PRD-183-canvas-task.md), [PRD-189](PRD-189-developer-authorization.md), supersedes [PRD-089](PRD-089-required-fields.md)

## Context
Ordinary Lists allow rapid capture. Required fields add conditions for certain destinations. This decision supersedes [PRD-089](PRD-089-required-fields.md).

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/30407234676887-Make-Custom-Fields-required). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Require a selected destination, creation rights and a nonblank title of 1 to 500 characters inclusive. Only the title is needed in a selected List without applicable required fields. Validate all currently applicable required fields after defaults and mapping, including explicit false as present. Apply this to manual, bulk, import, form, API, copy, template, recurrence, integration, AI and automated creation. Newly required fields do not erase existing tasks. Check again before closure.

## Consequences
A failed item reports its missing fields to authorized editors without creating a partial task.

## Acceptance criteria
- **Given** a normal List, **When** a 500-character title alone is supplied, **Then** the task saves.
- **Given** a mandatory checkbox is explicitly false, **When** creation is attempted, **Then** the checkbox counts as supplied.
- **Given** an empty or 501-character title or missing applicable value, **When** any creation path runs, **Then** no invalid task is produced.
