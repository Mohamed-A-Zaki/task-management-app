# PRD-145: Required fields block closure for applicable task types

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-031](../features/FEAT-031-field-definitions.md)
- **Related:** [PRD-099](PRD-099-closed-status.md), [PRD-101](PRD-101-status-transitions.md)

## Context
Milestones may need different details from ordinary tasks. Closure should respect the selected type.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-031-field-definitions.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6303499162647-Custom-Field-types) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Tasks, milestones and custom task types use their applicable field definitions. Business and higher plans may require fields. Any missing required value blocks every route to Closed, including bulk changes.

## Consequences
An explicit false checkbox value is distinct from a missing value.

## Acceptance criteria
- **Given** all required fields filled, **When** an editor closes a milestone, **Then** the field check passes.
- **Given** a required field applies only to another type, **When** a task closes, **Then** that field does not block it.
- **Given** one applicable value missing, **When** Mark Complete is used, **Then** the task stays open.
