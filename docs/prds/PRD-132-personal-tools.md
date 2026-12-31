# PRD-132: Reminders can be delegated while Notepad stays personal

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-025](../features/FEAT-025-my-work.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md)

## Context
People need reminders for themselves and others. Personal drafts need a separate boundary.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-025-my-work.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/18944788880791-My-Tasks-page-formerly-Home) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
A user may schedule a reminder for themselves or another recipient. Notepad entries belong solely to their author and are excluded from shared surfaces.

## Consequences
Sending a reminder shares only the reminder.

## Acceptance criteria
- **Given** a self-reminder, **When** the scheduled time arrives, **Then** the author receives the reminder.
- **Given** a reminder for a colleague, **When** it becomes due, **Then** the chosen colleague is the recipient.
- **Given** a private note, **When** a colleague searches for its exact words, **Then** the note is absent.
