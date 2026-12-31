# PRD-057: The nearest applicable grant wins before comparing sources

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-007](../features/FEAT-007-access-inheritance.md)
- **Related:** [PRD-306](PRD-306-r1-restricted-roles.md), [PRD-052](PRD-052-team-removal.md), [PRD-054](PRD-054-permission-levels.md), [PRD-055](PRD-055-public-inheritance.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-308](PRD-308-r1-primary-list-access.md)

## Context
Several grants can apply to the same person. The most local grant must be able to narrow as well as expand access.

## Options offered and your choice
The [product rules](../../ref/BUSINESS.md) establish proximity. The user adopted [individual precedence at equal scope](https://help.clickup.com/hc/en-us/articles/6309221065495-Permissions-in-detail). The highest applicable team grant wins a team-only tie at equal scope. Assumed default, confirmed by the user in the summary.

## Decision
Within role limits and private boundaries, use the nearest level with applicable grants. At that level an individual grant overrides all team grants. Without an individual grant use the highest permission among the applicable teams at that level.

## Consequences
A closer team grant can override a more distant individual grant. Removing a grant requires resolving the remaining sources again.

## Acceptance criteria
- **Given** individual full on a List and team view on its task, **When** the user accesses the task, **Then** only view applies.
- **Given** individual view and team full on the same task, **When** the user requests editing, **Then** editing is denied.
- **Given** team view and team comment at the same level with no personal grant, **When** the user opens the item, **Then** comment applies.
- **Given** individual comment on a Folder and team edit on its List, **When** the user opens an inheriting task there, **Then** edit applies.
- **Given** no applicable grant or default, **When** the user requests the item, **Then** access is denied.
