# PRD-314: Trash recovery requires both authority and prior access

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-039](PRD-039-workspace-roles.md), [PRD-307](PRD-307-r1-private-administration.md), [PRD-078](PRD-078-location-trash.md), [PRD-315](PRD-315-r1-restoration-destination.md), [PRD-316](PRD-316-r1-quick-undo.md), supersedes [PRD-079](PRD-079-trash-restoration-rights.md) for R1

## Context
Restoration can expose work that was previously restricted. Administrative authority must respect private boundaries.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Within applicable access limits Owners and Admins may restore deleted Spaces, Folders, Subfolders and Lists. A Member may restore only a Folder, Subfolder or List they both created and deleted. Space restoration is reserved for Owners and Admins, including during undo.

## Consequences
A Member can be allowed to delete a Space without being allowed to restore it.

## Acceptance criteria
- **Given** an authorized Admin within the retention period, **When** they restore a Space, **Then** restoration succeeds.
- **Given** a Member who created and deleted a List, **When** they restore it within the permitted window with its parent available, **Then** the List returns.
- **Given** a Member who created a Folder but another person deleted it, **When** the creator requests recovery, **Then** recovery is denied.
- **Given** a Member who deleted another person's List, **When** they request recovery, **Then** recovery is denied.
- **Given** a Member who created and deleted a Space, **When** they attempt immediate undo, **Then** Space restoration is denied.
