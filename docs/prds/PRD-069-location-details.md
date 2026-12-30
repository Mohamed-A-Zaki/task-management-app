# PRD-069: Spaces and folders require a nonblank name

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-009](../features/FEAT-009-spaces-and-folders.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-068](PRD-068-folder-hierarchy.md), [PRD-070](PRD-070-location-visibility.md)

## Context
Names identify locations in navigation. Renaming a location must preserve existing work.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md). The name cannot be blank, the description is optional and renaming requires full access. Assumed default, confirmed by the user in the summary.

## Decision
Spaces, Folders and Subfolders have a required name, color, icon and optional description. A name must contain a non-whitespace character. Renaming requires full permission on the location and preserves its contents.

## Consequences
A description may be omitted without preventing creation. Renaming does not relocate existing work.

## Acceptance criteria
- **Given** a new location with a valid name, **When** the creator omits the description, **Then** the location can be created with a color and icon.
- **Given** full access to a populated Folder, **When** the user renames it, **Then** the name changes and the contents stay in place.
- **Given** a saved name, **When** the user submits whitespace only, **Then** the existing name remains unchanged.
- **Given** edit access without full permission, **When** the user attempts to rename a Subfolder, **Then** the name stays unchanged.
