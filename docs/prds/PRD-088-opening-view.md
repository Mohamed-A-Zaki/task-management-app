# PRD-088: Unavailable opening views fall back to List view

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-011](../features/FEAT-011-space-preferences.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md), [PRD-087](PRD-087-required-views.md)

## Context
Teams may prefer to open a location in a particular view. Individual access to that view can vary.

## Options offered and your choice
The [product rules](../../ref/BUSINESS.md) specify location defaults. Shared changes require full permission and unavailable opening views fall back to List. Assumed default, confirmed by the user in the summary.

## Decision
A user with full permission on a Space, Folder, Subfolder or List can select its shared opening view. If that view is unavailable to a visitor who can access the location, the location opens in List view.

## Consequences
The fallback grants no access to a restricted view or location.

## Acceptance criteria
- **Given** an accessible location with Board selected, **When** an authorized visitor who can use Board opens it, **Then** Board appears first.
- **Given** an accessible location whose selected view is unavailable to this visitor, **When** the visitor opens the location, **Then** List view opens without disclosing restricted content.
- **Given** a user with edit permission only, **When** they attempt to change the shared opening view, **Then** the previous selection remains.
- **Given** a visitor without location access, **When** they follow a location link, **Then** the fallback grants no access.
