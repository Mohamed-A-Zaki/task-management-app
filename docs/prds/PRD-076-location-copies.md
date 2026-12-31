# PRD-076: Duplicated locations are independent and exclude inaccessible work

- **Status:** Superseded by [PRD-312](PRD-312-r1-location-copies.md)
- **Release successors:** R1 [PRD-312](PRD-312-r1-location-copies.md), R2 [PRD-355](PRD-355-r2-all-space-activation-paths-share-the-commercial-cap.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-056](PRD-056-private-boundaries.md), [PRD-059](PRD-059-hidden-items.md), [PRD-068](PRD-068-folder-hierarchy.md), [PRD-073](PRD-073-active-space-limit.md), [PRD-074](PRD-074-list-management.md)

## Context
Teams reuse an existing project as a starting point. Copying should not transfer private work or the original audience by accident.

## Options offered and your choice
The user adopted [ClickUp duplication](https://help.clickup.com/hc/en-us/articles/6311301775255-Duplicate-Spaces-Folders-Subfolders-and-Lists) with explicit privacy safeguards. Require source and destination authority and exclude direct shares and inaccessible content. Assumed default, confirmed by the user in the summary.

## Decision
Duplicating a Space, Folder, Subfolder or List requires full access to the source and creation rights at a valid destination. Copy the accessible structure and tasks independently, with an option to exclude archived tasks. Omit inaccessible private content and direct shares.

## Consequences
Copies respect the destination hierarchy and active Space limit. Editing the copy leaves the original intact.

## Acceptance criteria
- **Given** an accessible List with active and archived tasks, **When** an authorized user duplicates it without exclusions, **Then** both tasks are copied and editing either copy leaves its original unchanged.
- **Given** a duplication excluding archived tasks, **When** the copy completes, **Then** only accessible unarchived tasks are copied.
- **Given** a Folder with a hidden private child and direct shares, **When** the Folder is copied, **Then** the hidden child and source grants are absent from the copy.
- **Given** a destination without creation rights, **When** the user requests duplication, **Then** no copy is created.
- **Given** a Free workspace with five active Spaces, **When** the user duplicates a Space as active, **Then** the copy is blocked.
