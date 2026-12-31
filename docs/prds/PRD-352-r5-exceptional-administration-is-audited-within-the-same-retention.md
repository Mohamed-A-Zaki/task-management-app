# PRD-352: Exceptional administration is audited within the same retention window

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R5
- **Feature:** [FEAT-062](../features/FEAT-062-governance.md)
- **Related:** [PRD-307](PRD-307-r1-private-administration.md), [PRD-343](PRD-343-r1-event-retention.md), [PRD-302](PRD-302-enterprise-audit.md), supersedes [PRD-058](PRD-058-private-administration.md), [PRD-246](PRD-246-event-retention.md) for R5

## Context
Workspace management and access to private work are distinct. Enterprise oversight needs an accountable exception.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Only the enabled Enterprise setting permits exceptional Owner or Admin management of unshared private items. Record every attempt, preserve anonymous attribution after erasure and apply the basic event retention and reader rules to full audit history.

## Consequences
Exceptional authority produces evidence without creating a permanent share.

## Acceptance criteria
- **Given** exceptional access enabled, **When** an Admin manages private work, **Then** the actor and outcome are recorded.
- **Given** the retention anniversary arrives, **When** a reviewer queries the event, **Then** it has expired.
- **Given** exceptional access disabled, **When** an Owner tries to manage unshared work, **Then** the attempt is denied and logged.
