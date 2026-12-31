# PRD-146: Field changes preserve recoverable data

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-031](../features/FEAT-031-field-definitions.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md)

## Context
Changing a type can make values unreadable. Deletion needs a recovery period.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-031-field-definitions.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6303499162647-Custom-Field-types) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Only compatible type changes are permitted. Deletion requires confirmation and retains the field for recovery for 30 days.

## Consequences
An incompatible conversion cannot silently discard values.

## Acceptance criteria
- **Given** compatible definitions, **When** an authorized editor changes type, **Then** existing values remain usable.
- **Given** a confirmed deletion, **When** recovery occurs within 30 days, **Then** the field is restored.
- **Given** an incompatible conversion or cancelled deletion, **When** the change ends, **Then** the original field remains.
