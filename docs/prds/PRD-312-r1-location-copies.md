# PRD-312: Location copies remain independent

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-056](PRD-056-private-boundaries.md), [PRD-059](PRD-059-hidden-items.md), [PRD-068](PRD-068-folder-hierarchy.md), [PRD-074](PRD-074-list-management.md), supersedes [PRD-076](PRD-076-location-copies.md) for R1

## Context
Teams reuse an existing project as a starting point. Copying should not transfer private work or the original audience by accident.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Duplicating a Space, Folder, Subfolder or List requires full access to the source and creation rights at a valid destination. Copy the accessible structure and tasks independently, with an option to exclude archived tasks. Omit inaccessible private content and direct shares.

## Consequences
Copies cannot silently recreate a private audience.

## Acceptance criteria
- **Given** an accessible List with active and archived tasks, **When** an authorized user duplicates it without exclusions, **Then** both tasks are copied and editing either copy leaves its original unchanged.
- **Given** a duplication excluding archived tasks, **When** the copy completes, **Then** only accessible unarchived tasks are copied.
- **Given** a Folder with a hidden private child and direct shares, **When** the Folder is copied, **Then** the hidden child and source grants are absent from the copy.
- **Given** a destination without creation rights, **When** the user requests duplication, **Then** no copy is created.
