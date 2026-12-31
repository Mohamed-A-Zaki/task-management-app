# PRD-244: Support inspection needs a scoped expiring grant

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-027](../features/FEAT-027-platform-support.md)
- **Related:** [PRD-307](PRD-307-r1-private-administration.md), [PRD-135](PRD-135-platform-controls.md), [PRD-136](PRD-136-support-consent.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
Operational support does not imply data access. A grantor must be able to share the selected material.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
An Owner or Admin with full rights on the selected resources can approve a named support operator, case, reason and read scope for at most 24 hours. Grantor, Owner or Admin may revoke immediately. End at expiry, case closure, lost authority or revocation, whichever comes first. Log requests, decisions and inspections for Owner and Admin review. Suspension blocks new inspection, active inspection and ordinary exports.

## Consequences
Support cannot export or expand its own grant.

## Acceptance criteria
- **Given** a live recorded grant, **When** the named operator reads the selected item, **Then** an inspection event is recorded.
- **Given** the grant reaches expiry mid-session, **When** a page is requested, **Then** the next read fails.
- **Given** the Workspace is suspended, **When** an export or inspection runs, **Then** no content is delivered.
