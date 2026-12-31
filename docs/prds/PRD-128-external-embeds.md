# PRD-128: Embedded views respect source access

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-023](../features/FEAT-023-activity-and-embeds.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md)

## Context
Teams reference external resources alongside tasks. Sources can restrict display.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-023-activity-and-embeds.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310079875095-Intro-to-Activity-view) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
An Embed view displays supported external content within the chosen location subject to both location access and source restrictions.

## Consequences
Sharing the view cannot grant access at the external service.

## Acceptance criteria
- **Given** an embeddable public resource, **When** an authorized viewer opens the view, **Then** the resource appears.
- **Given** a restricted resource, **When** the source requires login, **Then** the viewer must authenticate there.
- **Given** a source that blocks embedding, **When** the view opens, **Then** no protected content is displayed.
