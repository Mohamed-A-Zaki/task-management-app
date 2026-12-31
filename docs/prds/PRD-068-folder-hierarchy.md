# PRD-068: Folders allow one optional Subfolder level

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-009](../features/FEAT-009-spaces-and-folders.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-311](PRD-311-r1-space-creation.md), [PRD-069](PRD-069-location-details.md), [PRD-070](PRD-070-location-visibility.md)

## Context
Small projects can keep Lists directly under a Space. Larger projects need grouping without unbounded nesting.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md). Folder creation requires full access on the parent. Assumed default, confirmed by the user in the summary.

## Decision
A Space can contain Folders. A Folder can contain Subfolders. A Subfolder cannot contain another folder. Creating either folder type requires full permission on its parent within role limits. Lists can belong directly to a Space, Folder or Subfolder. Tasks require a List.

## Consequences
The same depth constraints apply when relocating or copying work under [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md).

## Acceptance criteria
- **Given** full access to a Space and its Folder, **When** the user creates a Folder in the Space and a Subfolder in the Folder, **Then** both placements are valid.
- **Given** a Subfolder with full access, **When** the user adds a deeper folder, **Then** the request is rejected.
- **Given** a parent with only edit access, **When** the user requests a Folder, **Then** creation is denied.
- **Given** a Space, Folder or Subfolder, **When** the user chooses a List location, **Then** each is a valid parent.
- **Given** a Folder without a List, **When** the user tries to place a task directly in it, **Then** the placement is rejected.
