# PRD-078: Deleted locations remain recoverable for 30 days

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-313](PRD-313-r1-location-archive.md), [PRD-314](PRD-314-r1-trash-restoration-rights.md), [PRD-315](PRD-315-r1-restoration-destination.md), [PRD-316](PRD-316-r1-quick-undo.md)

## Context
An accidental deletion can affect an entire project. A clear recovery window distinguishes deletion from archiving.

## Options offered and your choice
The user approved the recovery rules for [Spaces](https://help.clickup.com/hc/en-us/articles/6309342765079-Archive-or-restore-Spaces) and [Folders and Lists](https://help.clickup.com/hc/en-us/articles/6308811160599-Archive-or-restore-Folders-Subfolders-and-Lists) within existing permissions.

## Decision
Deletion requires full permission on the Space, Folder, Subfolder or List. The location and its contents move to Trash for 30 days from deletion. At exactly 30 days deletion becomes permanent.

## Consequences
The Trash deadline is independent of quick undo and applies to the deleted hierarchy.

## Acceptance criteria
- **Given** a Folder with nested Lists and tasks, **When** an authorized user deletes it, **Then** the hierarchy leaves active work and enters Trash together.
- **Given** a deleted location just before 30 days elapse, **When** an eligible user requests recovery, **Then** the retention window is still open.
- **Given** exactly 30 days since deletion, **When** the user requests restoration, **Then** the location is permanently deleted and cannot be restored.
- **Given** edit access without full permission, **When** the user requests deletion, **Then** the location stays in place.
