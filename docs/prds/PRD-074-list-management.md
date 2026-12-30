# PRD-074: Lists require a name and a permitted parent

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-055](PRD-055-public-inheritance.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-068](PRD-068-folder-hierarchy.md), [PRD-071](PRD-071-personal-ordering.md), [PRD-072](PRD-072-personal-favorites.md)

## Context
Lists hold tasks even when projects do not use folders. Their placement and visibility determine who can reach that work.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md). The name cannot be blank, the description is optional and creation and management require full permission on the respective location. Assumed default, confirmed by the user in the summary.

## Decision
Creating a List requires full permission on its Space, Folder or Subfolder parent. Each List has a nonblank name, color, icon, optional description and public or private visibility. Renaming or managing the List requires full permission on it.

## Consequences
Accessible Lists support personal ordering and favorites without changing shared settings. Location defaults belong to [FEAT-011](../features/FEAT-011-space-preferences.md).

## Acceptance criteria
- **Given** full permission on a Subfolder, **When** the user creates a named private List without a description, **Then** the List appears under that Subfolder with its color, icon and private visibility.
- **Given** a populated List, **When** an authorized user renames it, **Then** its tasks remain in place.
- **Given** a whitespace-only name, **When** the user submits it, **Then** the name is rejected.
- **Given** only edit access to the parent, **When** the user attempts List creation, **Then** no List is created.
- **Given** an accessible List, **When** one user reorders it or adds a favorite, **Then** other users' ordering and favorites are unchanged.
