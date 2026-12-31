# PRD-340: Each core event has distinct eligible recipients

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-024](../features/FEAT-024-inbox-and-delivery.md)
- **Related:** [PRD-050](PRD-050-team-mentions.md), [PRD-091](PRD-091-assignee-count.md), [PRD-303](PRD-303-threaded-feedback.md), [PRD-320](PRD-320-r1-event-delivery.md), [PRD-130](PRD-130-inbox-state.md), supersedes [PRD-241](PRD-241-event-routing.md) for R1

## Context
Preferences choose channels but cannot identify the intended audience. Multiple paths may reach the same person.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Route assignments to new assignees, mentions to named readers and eligible Team members, comments to participants and followers, status and due changes to followers and assignees, reminders to recipients and invitations to the invited address or account. Recheck rights, actor exclusion and preferences on delivery. Send unregistered invitees only an invitation email. Deduplicate by person, event and channel. Snooze delays Inbox display only.

## Consequences
A single person can qualify through several routes without receiving duplicate notices.

## Acceptance criteria
- **Given** a reader follows and is mentioned via two Teams, **When** one event fires, **Then** at most one delivery per enabled channel arrives.
- **Given** a nonmember is invited, **When** routing runs, **Then** no private task text is sent.
- **Given** a queued reader loses access while snoozed, **When** delivery resumes, **Then** the item is withheld.
