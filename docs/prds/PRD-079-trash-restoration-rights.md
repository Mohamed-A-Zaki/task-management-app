# PRD-079: Role and prior access limit who can recover deleted locations

- **Status:** Superseded by [PRD-314](PRD-314-r1-trash-restoration-rights.md)
- **Release successors:** R1 [PRD-314](PRD-314-r1-trash-restoration-rights.md), R2 [PRD-355](PRD-355-r2-all-space-activation-paths-share-the-commercial-cap.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-039](PRD-039-workspace-roles.md), [PRD-058](PRD-058-private-administration.md), [PRD-078](PRD-078-location-trash.md), [PRD-080](PRD-080-restoration-destination.md), [PRD-081](PRD-081-quick-undo.md)

## Context
Restoration can expose work that was previously restricted. Administrative authority must respect private boundaries.

## Options offered and your choice
The user approved the recovery rules for [Spaces](https://help.clickup.com/hc/en-us/articles/6309342765079-Archive-or-restore-Spaces) and [Folders and Lists](https://help.clickup.com/hc/en-us/articles/6308811160599-Archive-or-restore-Folders-Subfolders-and-Lists) within existing permissions.

## Decision
Within applicable access limits Owners and Admins may restore deleted Spaces, Folders, Subfolders and Lists. A Member may restore only a Folder, Subfolder or List they both created and deleted. Space restoration is reserved for Owners and Admins, including during undo.

## Consequences
Recovery authority never grants general access to private content. The retention and destination rules still apply.

## Acceptance criteria
- **Given** an authorized Admin within the retention period, **When** they restore a Space within the plan limit, **Then** restoration succeeds.
- **Given** a Member who created and deleted a List, **When** they restore it within the permitted window with its parent available, **Then** the List returns.
- **Given** a Member who created a Folder but another person deleted it, **When** the creator requests recovery, **Then** recovery is denied.
- **Given** a Member who deleted another person's List, **When** they request recovery, **Then** recovery is denied.
- **Given** a Member who created and deleted a Space, **When** they attempt immediate undo, **Then** Space restoration is denied.
