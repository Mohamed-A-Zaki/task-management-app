# PRD-185: Map markers come from accessible Location fields

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-053](../features/FEAT-053-mind-maps-and-maps.md)
- **Related:** [PRD-144](PRD-144-field-scope.md), [PRD-059](PRD-059-hidden-items.md)

## Context
Geographic work needs a spatial view. Missing addresses must not imply a position.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-053-mind-maps-and-maps.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310295262231-Create-and-share-a-Mind-Map) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Map view places readable tasks with usable Location field values at their represented locations. Opening a marker respects current task access.

## Consequences
A task without a location remains available in other views.

## Acceptance criteria
- **Given** a task with a location, **When** Map opens, **Then** a marker represents the task.
- **Given** the location is cleared, **When** Map refreshes, **Then** the marker disappears.
- **Given** a hidden task has coordinates, **When** a viewer opens Map, **Then** no marker discloses them.
