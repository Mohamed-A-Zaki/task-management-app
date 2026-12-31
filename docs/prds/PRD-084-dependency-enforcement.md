# PRD-084: Strict dependency mode blocks closure until blockers are resolved

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-011](../features/FEAT-011-space-preferences.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-318](PRD-318-r1-tool-deactivation.md), [PRD-356](PRD-356-r2-strict-mode-depends-on-active-dependencies.md), [PRD-357](PRD-357-r2-placement-settings-retain-secondary-list-data.md)

## Context
A team may treat unfinished prerequisites as a warning or a hard constraint. This setting governs closure when Dependencies is enabled.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md).

## Decision
With Dependencies enabled, closing a task waiting on unfinished work raises a warning. Without strict mode the user can proceed. With strict mode the task cannot close while any blocker remains unresolved.

## Consequences
A resolved dependency no longer prevents closure. Other task completion rules continue to apply.

## Acceptance criteria
- **Given** a waiting task in non-strict mode, **When** the user confirms closure after the warning, **Then** the dependency rule allows closure.
- **Given** strict mode and one remaining unresolved blocker, **When** the user attempts closure, **Then** the task stays open.
- **Given** strict mode and all blockers resolved, **When** the user closes the task, **Then** no dependency warning or block remains.
