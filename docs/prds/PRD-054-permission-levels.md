# PRD-054: Item rights accumulate from view through full

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-007](../features/FEAT-007-access-inheritance.md)
- **Related:** [PRD-039](PRD-039-workspace-roles.md), [PRD-306](PRD-306-r1-restricted-roles.md), [PRD-055](PRD-055-public-inheritance.md), [PRD-057](PRD-057-permission-precedence.md)

## Context
Shared work needs distinct levels of authority. Contributors need predictable boundaries for each level.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md).

## Decision
Within role restrictions, view permits reading. Comment adds commenting. Edit adds creating and editing tasks. Full adds item settings, sharing and deletion.

## Consequences
The levels rank view below comment below edit below full. Workspace ownership actions remain separate.

## Acceptance criteria
- **Given** view access only, **When** the user reads then tries to comment, **Then** reading succeeds and commenting is denied.
- **Given** comment access, **When** the user comments then tries to edit a task, **Then** only the comment succeeds.
- **Given** edit access, **When** the user creates and edits tasks then tries to share or delete the item, **Then** task changes succeed but sharing and deletion are denied.
- **Given** full access without role restrictions, **When** the user manages settings, shares or deletes the item, **Then** each action is permitted.
