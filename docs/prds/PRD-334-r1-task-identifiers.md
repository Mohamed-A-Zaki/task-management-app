# PRD-334: A readable Space identifier never replaces the original ID

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), supersedes [PRD-220](PRD-220-task-identifiers.md) for R1

## Context
Identifiers must survive edits. The local fallback overrides the reference product's paid restriction.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Assign every task an immutable unique ID. Beta Spaces can enable readable IDs with a Workspace-unique uppercase prefix and a positive increasing sequence. Never recycle issued IDs. Original links survive moves and tool changes.

## Consequences
A move cannot break an original task link.

## Acceptance criteria
- **Given** two tasks have identical titles, **When** they are saved, **Then** their original IDs differ.
- **Given** a conflicting prefix is submitted, **When** it is saved, **Then** the conflict is rejected without changing IDs.
- **Given** a beta Space enables readable IDs, **When** a task moves, **Then** its original link still works subject to access.
