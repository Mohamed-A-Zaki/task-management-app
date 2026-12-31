# PRD-372: Departing reviewers return assignments to the queue

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R3
- **Feature:** [FEAT-044](../features/FEAT-044-timesheets.md)
- **Related:** [PRD-328](PRD-328-r1-voluntary-departure.md), [PRD-168](PRD-168-weekly-approval.md), supersedes [PRD-211](PRD-211-voluntary-departure.md) for R3

## Context
Departure can be voluntary. Outstanding work still needs an owner.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Return pending reviews to the administrative queue on reviewer departure without approving or discarding hours.

## Consequences
Review ownership can change without changing submitted hours.

## Acceptance criteria
- **Given** a reviewer leaves, **When** the queue opens, **Then** their pending week awaits reassignment.
- **Given** another reviewer remains, **When** a different user leaves, **Then** the unaffected review stays assigned.
- **Given** a former reviewer follows a link, **When** they attempt approval, **Then** the action fails.
