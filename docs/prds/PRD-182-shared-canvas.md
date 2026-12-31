# PRD-182: Whiteboard collaborators share a live canvas

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-052](../features/FEAT-052-whiteboards.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md)

## Context
Teams sketch ideas together. Viewers need to follow changes without moving objects.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-052-whiteboards.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/29295148751639-Whiteboards-feature-availability-and-limits) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Authorized editors draw and manipulate shapes, sticky notes and connectors in real time. Current viewers receive canvas changes under their existing permissions.

## Consequences
A shared canvas does not give every visitor edit rights.

## Acceptance criteria
- **Given** two editors, **When** they add separate shapes, **Then** both shapes appear for both editors.
- **Given** a sticky note moves, **When** a collaborator watches, **Then** the new position appears.
- **Given** a view-only visitor, **When** they try to erase a drawing, **Then** the drawing remains.
