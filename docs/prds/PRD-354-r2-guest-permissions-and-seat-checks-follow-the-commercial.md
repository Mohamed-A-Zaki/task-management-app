# PRD-354: Guest permissions and seat checks follow the commercial tier

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-309](PRD-309-r1-sharing-authority.md), [PRD-310](PRD-310-r1-guest-sharing-limits.md), [PRD-327](PRD-327-r1-scoped-invitations.md), [PRD-331](PRD-331-r1-guest-boundaries.md), [PRD-142](PRD-142-plan-quotas.md), [PRD-251](PRD-251-downgrade-preservation.md), supersedes [PRD-061](PRD-061-sharing-authority.md), [PRD-063](PRD-063-guest-sharing-limits.md), [PRD-210](PRD-210-scoped-invitations.md), [PRD-215](PRD-215-guest-boundaries.md) for R2

## Context
Teams collaborate on both private and public work. Sharing must preserve the recipient's existing role restrictions.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Free Guest grants are capped at view including Team rights. Core and higher allow scoped grants within role limits. Guests count toward capacity without seat charges. Check capacity on resend and acceptance. Cap existing rights on downgrade without erasing stored grants.

## Consequences
A stored Guest grant can survive a downgrade without defeating its effective ceiling.

## Acceptance criteria
- **Given** a Core Guest with comment permission, **When** they comment, **Then** the comment is saved.
- **Given** the Workspace downgrades to Free, **When** the Guest returns, **Then** only reading is available.
- **Given** the Guest cap is full, **When** a pending invitation is redeemed, **Then** membership is not added.
