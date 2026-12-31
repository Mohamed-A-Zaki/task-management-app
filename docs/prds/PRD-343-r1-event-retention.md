# PRD-343: Basic administration events expire after one calendar year

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-028](../features/FEAT-028-export-and-audit.md)
- **Related:** [PRD-307](PRD-307-r1-private-administration.md), [PRD-138](PRD-138-basic-audit.md), [PRD-329](PRD-329-r1-access-recheck.md), supersedes [PRD-246](PRD-246-event-retention.md) for R1

## Context
Basic history includes privileged operations. A consistent retention window lets reviewers identify expired events.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Keep membership, role, Workspace settings, support consent and export events for one calendar year from the UTC event instant. Expire at the anniversary or the last February day for a missing leap date. Only current Owners and Admins can review basic history. Preserve non-identifying attribution after erasure.

## Consequences
Erasing an account must not extend the event retention period.

## Acceptance criteria
- **Given** an Admin opens a basic event just before expiry, **When** the event is queried, **Then** it is visible.
- **Given** the anniversary arrives, **When** the same query runs, **Then** the expired event is excluded.
- **Given** a Member receives a saved audit link, **When** they follow it, **Then** the event is withheld.
