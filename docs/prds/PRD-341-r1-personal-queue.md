# PRD-341: Personal work separates undated assignments and reminders

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-025](../features/FEAT-025-my-work.md)
- **Related:** [PRD-094](PRD-094-overdue-cutoff.md), [PRD-115](PRD-115-assigned-comments.md), [PRD-131](PRD-131-my-work.md), [PRD-132](PRD-132-personal-tools.md), [PRD-068](PRD-068-folder-hierarchy.md), [PRD-074](PRD-074-list-management.md), supersedes [PRD-242](PRD-242-personal-queue.md) for R1

## Context
An undated assignment still needs an owner. Personal work should not leak across memberships.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Show open undated assignments in Unscheduled and completed work separately. Remove departed assignments. Each participating user has a private Personal List in their Workspace with its own status set and ordinary task validation. Recipients may complete or dismiss their own reminders. Cancel undelivered reminders when the recipient leaves.

## Consequences
Cancelling an outstanding reminder never transfers its private text to another recipient.

## Acceptance criteria
- **Given** an undated assignment arrives, **When** Home opens, **Then** it appears once in Unscheduled.
- **Given** the recipient dismisses a reminder, **When** its due time returns, **Then** no repeat is delivered.
- **Given** a departing recipient, **When** their reminder becomes due, **Then** no content is sent.
