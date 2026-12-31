# PRD-320: Recipients configure delivery by event and channel

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-024](../features/FEAT-024-inbox-and-delivery.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-303](PRD-303-threaded-feedback.md), supersedes [PRD-129](PRD-129-event-delivery.md) for R1

## Context
A person may want email for assignments and only Inbox for comments. Private events need the same access checks as their sources.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Recipients configure Inbox, email and browser push independently for assignments, mentions, comments, status changes, due changes, reminders and invitations. Suppress the actor's own change notifications and inaccessible material. A scheduled reminder is a separate event.

## Consequences
Disabling one delivery route leaves other selected routes intact.

## Acceptance criteria
- **Given** email enabled only for assignments, **When** a colleague assigns work, **Then** email is sent for the assignment.
- **Given** a user changes their own task status, **When** delivery is evaluated, **Then** the actor receives no echo.
- **Given** access revoked before delivery, **When** a private comment is processed, **Then** its content is withheld.
