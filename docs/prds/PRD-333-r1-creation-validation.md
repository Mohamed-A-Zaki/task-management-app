# PRD-333: New tasks require creation rights and a valid title

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-308](PRD-308-r1-primary-list-access.md), [PRD-090](PRD-090-task-description.md), [PRD-054](PRD-054-permission-levels.md), supersedes [PRD-219](PRD-219-creation-validation.md) for R1

## Context
Ordinary Lists allow rapid capture. Required fields add conditions for certain destinations.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
For manual creation, supported bulk creation, copies and conversions require a selected List, creation authority and a nonblank title of 1 to 500 characters inclusive. Once a List is selected only the title is required in beta. Reject invalid items without partial creation.

## Consequences
Scheduling and assignment can wait until after capture.

## Acceptance criteria
- **Given** a normal List, **When** a 500-character title alone is supplied, **Then** the task saves.
- **Given** a title is exactly 500 characters, **When** an authorized editor saves, **Then** the full title is retained.
- **Given** a blank or 501-character title or absent permission, **When** creation is attempted, **Then** no task is created.
