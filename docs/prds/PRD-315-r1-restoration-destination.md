# PRD-315: Restore deleted locations under their original parent

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-068](PRD-068-folder-hierarchy.md), [PRD-078](PRD-078-location-trash.md), [PRD-314](PRD-314-r1-trash-restoration-rights.md), supersedes [PRD-080](PRD-080-restoration-destination.md) for R1

## Context
Users rely on the project structure to find restored work. Restoring under an unrelated parent could change access.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Restore the deleted location and its contents to their original position. Restore any separately deleted parent first.

## Consequences
Separate deletions require recovery in parent-first order.

## Acceptance criteria
- **Given** a deleted Folder with its descendants and an available parent, **When** an eligible user restores it, **Then** the Folder and its contents return under the original parent.
- **Given** a List deleted separately before its parent, **When** the user tries to recover the List first, **Then** recovery is blocked until the parent returns.
- **Given** the original parent has been recovered and the List is still recoverable, **When** the eligible user retries, **Then** the List returns there.
