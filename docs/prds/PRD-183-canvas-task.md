# PRD-183: A Whiteboard idea can become a task

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-052](../features/FEAT-052-whiteboards.md)
- **Related:** [PRD-333](PRD-333-r1-creation-validation.md), [PRD-054](PRD-054-permission-levels.md), [PRD-377](PRD-377-r4-external-writes-follow-destination-validation.md)

## Context
Brainstorming produces action items. Task creation requires a valid destination.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-052-whiteboards.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/29295148751639-Whiteboards-feature-availability-and-limits) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Convert a selected canvas element into a task using its content and a valid task title in a permitted List. Keep the resulting task subject to its own access rules.

## Consequences
A canvas reference cannot reveal a restricted task.

## Acceptance criteria
- **Given** a titled sticky note, **When** an editor confirms conversion, **Then** a task is created in the selected List.
- **Given** an untitled shape, **When** the editor provides a title, **Then** creation can proceed.
- **Given** a restricted List, **When** an unauthorized editor requests conversion, **Then** no task is created.
