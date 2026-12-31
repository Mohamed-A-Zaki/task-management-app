# PRD-379: Readable identifiers remain available across paid transitions

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-334](PRD-334-r1-task-identifiers.md), [PRD-345](PRD-345-r2-entitlement-resolution.md), supersedes [PRD-220](PRD-220-task-identifiers.md) for R2

## Context
Identifiers must survive edits. The local fallback overrides the reference product's paid restriction.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
All commercial tiers including Free and Core permit readable Space IDs. Preserve original IDs and links across tier changes.

## Consequences
A previously issued readable ID cannot be claimed by another task.

## Acceptance criteria
- **Given** a Free manager enables IDs, **When** a task is created, **Then** a readable ID appears.
- **Given** a Workspace changes to Core, **When** an original link opens, **Then** the same task resolves.
- **Given** a tier change occurs, **When** an old ID is requested for reuse, **Then** it remains unavailable.
