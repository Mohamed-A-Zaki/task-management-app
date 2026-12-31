# PRD-213: Every disclosure uses effective access at delivery

- **Status:** Superseded by [PRD-329](PRD-329-r1-access-recheck.md)
- **Release successors:** R1 [PRD-329](PRD-329-r1-access-recheck.md), R3 [PRD-364](PRD-364-r3-workspace-reports-and-time-exports-enforce-current-rights.md), R5 [PRD-374](PRD-374-r5-assistant-responses-recheck-permissions-at-delivery.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-007](../features/FEAT-007-access-inheritance.md)
- **Related:** [PRD-055](PRD-055-public-inheritance.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-058](PRD-058-private-administration.md), [PRD-059](PRD-059-hidden-items.md), [PRD-065](PRD-065-share-revocation.md), [PRD-133](PRD-133-workspace-search.md), [PRD-137](PRD-137-workspace-export.md), [PRD-173](PRD-173-dashboard-visibility.md), [PRD-194](PRD-194-assistant-access.md)

## Context
A saved result can outlive a grant. Partial filters can disclose private counts.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Resolve current role, closest grant and private boundaries at delivery, including cached search, export, reports, downloads, direct links and AI output. Rebuild or withhold stale results and remove inaccessible labels, totals and excerpts. On revocation stop future live updates.

## Consequences
Views and background work agree after changes.

## Acceptance criteria
- **Given** a nearer individual restriction and a stronger Team grant, **When** the reader opens a task, **Then** the individual restriction wins at the same level.
- **Given** the nearer restriction is revoked, **When** the task is requested again, **Then** remaining grants are recomputed.
- **Given** the last private grant expires during export, **When** delivery runs, **Then** the item is omitted or delivery is withheld.
