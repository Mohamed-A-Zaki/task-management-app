# PRD-361: Cleared dependency notices honor current recipients

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-033](../features/FEAT-033-dependencies.md)
- **Related:** [PRD-320](PRD-320-r1-event-delivery.md), [PRD-340](PRD-340-r1-event-routing.md), [PRD-149](PRD-149-dependency-cycle.md), supersedes [PRD-129](PRD-129-event-delivery.md), [PRD-241](PRD-241-event-routing.md) for R2

## Context
A person may want email for assignments and only Inbox for comments. Private events need the same access checks as their sources.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Route cleared-dependency events to dependent assignees and followers under per-channel preferences, excluding the actor and inaccessible targets. Deduplicate overlaps.

## Consequences
An assignment and a subscription cannot cause a duplicate delivery.

## Acceptance criteria
- **Given** an eligible follower opts into email, **When** the dependency clears, **Then** one email is sent.
- **Given** the same person is assigned and following, **When** delivery runs, **Then** one notice per enabled channel results.
- **Given** access lapses before dispatch, **When** the queue runs, **Then** no details are sent.
