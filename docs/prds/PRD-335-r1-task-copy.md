# PRD-335: Task copies are independent and audience-checked

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-312](PRD-312-r1-location-copies.md), [PRD-104](PRD-104-subtask-fields.md), [PRD-117](PRD-117-attachment-scan.md), [PRD-333](PRD-333-r1-creation-validation.md), supersedes [PRD-224](PRD-224-task-copy.md) for R1

## Context
Copying saves effort. A destination may expose work to new readers.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Require source read and target creation rights. Preview and confirm audience expansion. Copy selected readable descriptions, field values, cleared checklists and optional readable descendants with new identities. Revalidate status and assignees. Exclude history, followers, direct grants and private references.

## Consequences
Copied descendants do not inherit the source's sharing grants.

## Acceptance criteria
- **Given** a valid source, **When** a copy is edited, **Then** the original is unchanged.
- **Given** a destination has broader visibility, **When** the editor cancels, **Then** nothing is created.
- **Given** the destination rejects a child mapping, **When** the branch is copied, **Then** no partial branch is created.
