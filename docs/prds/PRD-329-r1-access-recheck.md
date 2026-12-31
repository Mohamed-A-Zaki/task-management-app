# PRD-329: Access must still hold at delivery

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-007](../features/FEAT-007-access-inheritance.md)
- **Related:** [PRD-055](PRD-055-public-inheritance.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-307](PRD-307-r1-private-administration.md), [PRD-059](PRD-059-hidden-items.md), [PRD-065](PRD-065-share-revocation.md), [PRD-321](PRD-321-r1-workspace-search.md), [PRD-322](PRD-322-r1-workspace-export.md), supersedes [PRD-213](PRD-213-access-recheck.md) for R1

## Context
A saved result can outlive a grant. Partial filters can disclose private counts.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Recheck current role, closest grant and private boundaries for search, exports, downloads, direct links and live delivery. Rebuild or withhold stale results and remove inaccessible labels, counts and excerpts. Stop updates after revocation.

## Consequences
A cached response cannot preserve an expired permission.

## Acceptance criteria
- **Given** a nearer individual restriction and a stronger Team grant, **When** the reader opens a task, **Then** the individual restriction wins at the same level.
- **Given** the nearer restriction is revoked, **When** the task is requested again, **Then** remaining grants are recomputed.
- **Given** the last private grant expires during export, **When** delivery runs, **Then** the item is omitted or delivery is withheld.
