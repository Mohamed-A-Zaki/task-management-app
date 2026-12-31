# PRD-127: Activity history follows current access

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-023](../features/FEAT-023-activity-and-embeds.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md)

## Context
A team may need to trace a change. Historical entries can disclose private work.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-023-activity-and-embeds.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310079875095-Intro-to-Activity-view) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Activity view shows changes in the selected scope with actor, event and time for currently accessible items.

## Consequences
Losing access also removes the item's history from that viewer.

## Acceptance criteria
- **Given** a visible edit, **When** a reader opens Activity, **Then** the actor and event appear.
- **Given** two locations, **When** one is selected, **Then** only its activity appears.
- **Given** revoked access, **When** the feed refreshes, **Then** the private event is absent.
