# PRD-170: Only unfinished work carries forward

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-045](../features/FEAT-045-sprints.md)
- **Related:** [PRD-319](PRD-319-r1-completion-effects.md)

## Context
Unfinished items may span iterations. Completed work belongs to the original result.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-045-sprints.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/40976121279639-How-to-set-up-Sprint-planning-for-Agile-teams) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
At Sprint close support automatic or manual carryover of unfinished tasks into the next Sprint. Exclude Done and Closed tasks and avoid duplicate placements.

## Consequences
Completed work does not inflate the next Sprint's commitments.

## Acceptance criteria
- **Given** one unfinished item, **When** automatic carryover runs, **Then** it appears once in the next Sprint.
- **Given** manual mode, **When** no items are selected, **Then** nothing moves.
- **Given** one completed item, **When** carryover runs again, **Then** it is not added.
