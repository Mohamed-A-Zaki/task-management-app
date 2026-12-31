# PRD-191: Google Calendar sync follows the selected account and work scope

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-057](../features/FEAT-057-connected-tools.md)
- **Related:** [PRD-124](PRD-124-calendar-scheduling.md), [PRD-059](PRD-059-hidden-items.md)

## Context
Work schedules span tools. An account connection must stay within its grant.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-057-connected-tools.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/12580135233559-Intro-to-the-App-Center) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Connect Google Calendar to synchronize selected dated work with the authorized calendar. Restrict sync to selected accessible work and stop future synchronization on disconnect.

## Consequences
Disconnecting leaves the original task intact.

## Acceptance criteria
- **Given** a permitted scheduled task, **When** the calendar synchronizes, **Then** the linked calendar reflects its date.
- **Given** an unselected task, **When** sync runs, **Then** no calendar entry is created for it.
- **Given** a disconnected account, **When** a task date changes, **Then** no update is sent.
