# PRD-086: Locations inherit statuses unless explicitly customized

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-011](../features/FEAT-011-space-preferences.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-068](PRD-068-folder-hierarchy.md), [PRD-074](PRD-074-list-management.md)

## Context
A shared workflow should reach child locations by default. Some projects need their own stages.

## Options offered and your choice
The user adopted [status inheritance](https://help.clickup.com/hc/en-us/articles/6308803927831-Task-statuses-for-Folders-and-Subfolders). Shared status changes require full permission. Assumed default, confirmed by the user in the summary.

## Decision
A Space supplies its status set. Each Folder, Subfolder and List inherits from its immediate parent by default. Full permission on the location is required to customize shared statuses or return to inheritance.

## Consequences
Descendants using inheritance follow the nearest configured set. Status transition rules belong to [FEAT-013](../features/FEAT-013-status-workflows.md).

## Acceptance criteria
- **Given** a List directly under a Space with no override, **When** the Space status set changes, **Then** the List inherits the updated set.
- **Given** a Folder with custom statuses and an inheriting Subfolder and List, **When** the Space changes its statuses, **Then** the descendants still use the Folder set.
- **Given** a user with full permission on a customized List, **When** they restore inheritance, **Then** the current parent set applies.
- **Given** a user with edit permission only, **When** they attempt to customize shared statuses, **Then** the change is rejected.
