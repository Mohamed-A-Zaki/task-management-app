# PRD-087: List view is mandatory throughout the Space hierarchy

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-011](../features/FEAT-011-space-preferences.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-068](PRD-068-folder-hierarchy.md), [PRD-074](PRD-074-list-management.md), [PRD-088](PRD-088-opening-view.md)

## Context
People need a reliable way to access work at every level. Teams may require additional perspectives.

## Options offered and your choice
The user adopted [required views](https://help.clickup.com/hc/en-us/articles/6310293474199-Make-a-required-view). Shared view changes require full permission. Assumed default, confirmed by the user in the summary.

## Decision
Every Space, Folder, Subfolder and List has a required List view. Users with full permission on the Space can designate additional required views for it. A required view cannot be deleted while required.

## Consequences
Full permission is required to manage shared views at the affected location. Selecting a different opening view does not remove List view.

## Acceptance criteria
- **Given** a new location at any supported level, **When** its views are inspected, **Then** List view is present and required.
- **Given** a user with full Space permission, **When** they require an available Board view and try to delete it, **Then** deletion is blocked while required.
- **Given** a user with full permission, **When** they attempt to remove the mandatory List view, **Then** the view remains available.
- **Given** a user with only edit permission, **When** they attempt to change required shared views, **Then** the change is denied.
