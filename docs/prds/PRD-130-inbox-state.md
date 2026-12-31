# PRD-130: Inbox actions affect only the recipient

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-024](../features/FEAT-024-inbox-and-delivery.md)
- **Related:** [PRD-303](PRD-303-threaded-feedback.md)

## Context
People return to work at different times. Clearing a notice should leave its source intact.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-024-inbox-and-delivery.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/33947959867543-What-is-the-Inbox) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Inbox separates Important from Other. A recipient can mark unread, snooze until a chosen time or clear a notice from the active inbox.

## Consequences
Other recipients keep independent state.

## Acceptance criteria
- **Given** a read notice, **When** its recipient marks it unread, **Then** it appears unread.
- **Given** a snoozed item, **When** its chosen time arrives, **Then** it returns to the active inbox.
- **Given** a shared event, **When** one recipient clears it, **Then** the source and other recipients' notices remain.
