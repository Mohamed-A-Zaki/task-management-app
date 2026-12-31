# PRD-138: Administrative events have a basic review history

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-028](../features/FEAT-028-export-and-audit.md)
- **Related:** [PRD-041](PRD-041-membership-administration.md), [PRD-307](PRD-307-r1-private-administration.md)

## Context
Workspace administrators need accountability before enterprise reporting. Event metadata can be reviewed separately from private work.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-028-export-and-audit.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310786693015-How-do-I-export-my-Workspace-s-data) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Authorized administrators can review membership, role and Workspace administration changes by actor, time, action and affected target. Private item content remains restricted.

## Consequences
The basic event record is distinct from enterprise audit reporting.

## Acceptance criteria
- **Given** a role changes, **When** an administrator checks history, **Then** the actor and affected member appear.
- **Given** a member is removed, **When** the event is reviewed, **Then** the removal remains attributable.
- **Given** a Guest, **When** they request administrative history, **Then** no records appear.
