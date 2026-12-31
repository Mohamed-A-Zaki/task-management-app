# PRD-253: Custom task types have explicit defaults and safe retirement

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-031](../features/FEAT-031-field-definitions.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-144](PRD-144-field-scope.md), [PRD-145](PRD-145-required-fields-by-type.md), [PRD-333](PRD-333-r1-creation-validation.md), [PRD-375](PRD-375-r2-destination-fields-apply-after-defaults-and-mapping.md)

## Context
A List can specialize its work. Deleting a used type must not orphan tasks.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/17564381376919-Custom-task-types). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Owners and Admins create uniquely named Workspace types alongside Task and Milestone. Full List managers select a default, initially Task. An explicit type overrides it. Editors may change type with validated fields. Retiring an in-use custom type requires a replacement, preview and successful remap of affected defaults and tasks. Preserve prior values outside the new type as history. Built-ins cannot be retired.

## Consequences
New tasks from every entry point use the same default.

## Acceptance criteria
- **Given** a List defaults to Bug, **When** no type is selected on a valid task, **Then** Bug is used.
- **Given** an explicit Milestone is supplied, **When** the task saves, **Then** the default does not override it.
- **Given** a required replacement value is missing, **When** the type is retired, **Then** neither tasks nor defaults change.
