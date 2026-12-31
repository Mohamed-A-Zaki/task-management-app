# PRD-246: Administrative evidence expires after one calendar year

- **Status:** Superseded by [PRD-343](PRD-343-r1-event-retention.md)
- **Release successors:** R1 [PRD-343](PRD-343-r1-event-retention.md), R5 [PRD-352](PRD-352-r5-exceptional-administration-is-audited-within-the-same-retention.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-028](../features/FEAT-028-export-and-audit.md)
- **Related:** [PRD-058](PRD-058-private-administration.md), [PRD-138](PRD-138-basic-audit.md), [PRD-213](PRD-213-access-recheck.md)

## Context
Basic events exist before full Enterprise logs. Retention must include failed privileged actions.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Keep basic administration, support consent and Enterprise audit records for one calendar year from the event instant in UTC, expiring at the anniversary or the last day of February for a missing leap date. Only current Owners and Admins can review available records. Basic history covers membership, roles, Workspace settings, support and exports. Enterprise extends this scope. Preserve non-identifying attribution after erasure.

## Consequences
Membership changes neither extend retention nor grant content access.

## Acceptance criteria
- **Given** an Admin opens a basic event just before expiry, **When** the event is queried, **Then** it is visible.
- **Given** the anniversary arrives, **When** the same query runs, **Then** the expired event is excluded.
- **Given** a Member receives a saved audit link, **When** they follow it, **Then** the event is withheld.
