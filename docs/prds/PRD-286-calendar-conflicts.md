# PRD-286: Calendar sync separates outbound publication from inbound viewing

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-057](../features/FEAT-057-connected-tools.md)
- **Related:** [PRD-191](PRD-191-calendar-connection.md), [PRD-238](PRD-238-calendar-drag.md)

## Context
Changing a meeting can accidentally reschedule a project. A calendar may have a wider audience.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/40984709806103-How-to-manage-multiple-calendars-in-one-view). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Publish selected dated tasks as linked Google Calendar events after audience confirmation. Reflect task date and title changes. Show imported external events read-only without creating tasks. If a linked event is independently edited, pause that pair and let the connector owner republish the readable task or unlink. Removing a source task removes the managed event when authorized. Removing an event never deletes the task. Disconnection stops both directions and reports any remaining external copies.

## Consequences
A calendar edit cannot overwrite task history.

## Acceptance criteria
- **Given** a linked task date changes, **When** sync runs twice, **Then** one event reflects the new date.
- **Given** both sides change, **When** synchronization runs, **Then** the pair awaits reconciliation.
- **Given** an external event is removed, **When** the calendar refreshes, **Then** the original task remains.
