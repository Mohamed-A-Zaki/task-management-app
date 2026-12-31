# PRD-075: Moving a location preserves work and recalculates inherited access

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-055](PRD-055-public-inheritance.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-068](PRD-068-folder-hierarchy.md), [PRD-071](PRD-071-personal-ordering.md), [PRD-074](PRD-074-list-management.md), [PRD-316](PRD-316-r1-quick-undo.md)

## Context
Relocating existing work can change its audience. Users need to know about expanded visibility before committing a move.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md). Require source and destination authority and warn about wider access before confirmation. Assumed default, confirmed by the user in the summary.

## Decision
Moving a Folder, Subfolder or List requires full permission on the source and creation rights at a valid destination in the same workspace. Reject cycles and excess nesting. Warn before confirmation if access would expand. Preserve contents and resolve inheritance at the new location.

## Consequences
Personal ordering does not move work. A cancelled move leaves placement and permissions unchanged.

## Acceptance criteria
- **Given** a List with tasks, **When** an authorized user confirms a valid move, **Then** the same tasks remain and inheritance uses the new parent.
- **Given** a move would expose content to more people, **When** the user cancels after the warning, **Then** the original location and access remain unchanged.
- **Given** a Folder containing a Subfolder, **When** moving it would exceed the allowed depth or put it under itself, **Then** the move is rejected.
- **Given** a destination outside the workspace or without creation permission, **When** the user requests a move, **Then** the source remains unchanged.
