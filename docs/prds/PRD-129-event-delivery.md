# PRD-129: Notification settings apply per event and channel

- **Status:** Superseded by [PRD-320](PRD-320-r1-event-delivery.md)
- **Release successors:** R1 [PRD-320](PRD-320-r1-event-delivery.md), R2 [PRD-361](PRD-361-r2-cleared-dependency-notices-honor-current-recipients.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-024](../features/FEAT-024-inbox-and-delivery.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-303](PRD-303-threaded-feedback.md)

## Context
A person may want email for assignments and only Inbox for comments. Private events need the same access checks as their sources.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-024-inbox-and-delivery.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/33947959867543-What-is-the-Inbox) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Each recipient configures Inbox, email and browser push independently for assignments, mentions, comments, status or due changes, cleared dependencies, reminders and invitations. Do not notify the actor of their own change or reveal inaccessible content.

## Consequences
A scheduled self-reminder is a later reminder event rather than an echo of its creation.

## Acceptance criteria
- **Given** email enabled only for assignments, **When** a colleague assigns work, **Then** email is sent for the assignment.
- **Given** a user changes their own task status, **When** delivery is evaluated, **Then** the actor receives no echo.
- **Given** access revoked before delivery, **When** a private comment is processed, **Then** its content is withheld.
