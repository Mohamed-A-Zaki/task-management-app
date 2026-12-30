# PRD-070: Space and folder privacy changes require full access

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-009](../features/FEAT-009-spaces-and-folders.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-055](PRD-055-public-inheritance.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-059](PRD-059-hidden-items.md)

## Context
A single location can contain work for different audiences. Privacy changes affect which descendants are visible.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md). Visibility changes require full access. Assumed default, confirmed by the user in the summary.

## Decision
Spaces, Folders and Subfolders may be public or private. Changing visibility requires full permission on the location. Public inheritance and private boundaries follow [PRD-055](PRD-055-public-inheritance.md) and [PRD-056](PRD-056-private-boundaries.md).

## Consequences
A public child cannot expose a private ancestor. Direct shares still follow the established access rules.

## Acceptance criteria
- **Given** full permission on a public Folder, **When** the user makes it private, **Then** people relying solely on its parent's grant lose inherited access.
- **Given** a private Folder with a public Subfolder, **When** an unshared person browses the parent Space, **Then** neither location appears.
- **Given** edit access without full permission, **When** the user tries to change privacy, **Then** visibility remains unchanged.
