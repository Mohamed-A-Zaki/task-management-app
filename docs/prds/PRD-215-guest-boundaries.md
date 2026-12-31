# PRD-215: Guest entitlements use the local tier rules

- **Status:** Superseded by [PRD-331](PRD-331-r1-guest-boundaries.md)
- **Release successors:** R1 [PRD-331](PRD-331-r1-guest-boundaries.md), R2 [PRD-354](PRD-354-r2-guest-permissions-and-seat-checks-follow-the-commercial.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-040](PRD-040-restricted-roles.md), [PRD-054](PRD-054-permission-levels.md), [PRD-063](PRD-063-guest-sharing-limits.md), [PRD-304](PRD-304-subscription-rates.md), [PRD-142](PRD-142-plan-quotas.md)

## Context
External guest rights differ across products. Pricing cannot implicitly elevate access.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6310022323991-Guest-type-user-roles). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Apply the local Guest view ceiling on Free and the scoped grant ceiling on paid plans. Guests remain unbilled and count against the local quota. Recalculate at downgrade without deleting the stored grant. Beta permits scoped rights without ordinary quotas. No Guest gains directory access or invitation authority.

## Consequences
Teams cannot bypass a Guest restriction.

## Acceptance criteria
- **Given** a paid Guest with comment rights, **When** they comment, **Then** the contribution is accepted.
- **Given** a downgrade to Free, **When** the same Guest returns, **Then** only reading remains.
- **Given** a Free Guest joins a full Team, **When** they attempt editing, **Then** the write is rejected.
