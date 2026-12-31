# PRD-251: Quota reductions preserve the oldest eligible resources first

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-073](PRD-073-active-space-limit.md), [PRD-142](PRD-142-plan-quotas.md), [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-331](PRD-331-r1-guest-boundaries.md), [PRD-354](PRD-354-r2-guest-permissions-and-seat-checks-follow-the-commercial.md)

## Context
Excess data must survive a downgrade. Concurrent additions cannot bypass a limit.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Guest formulas use active non-Guest seats and count accepted Guests once. Recheck on acceptance. For count limits keep the oldest active Spaces and Guests first, with stable ID tie breaks. Excess remains read-only within prior rights. Archived Spaces do not consume slots. Over-storage blocks new bytes but keeps reads and cleanup. Disable paid-only writes, preserve private boundaries and restore eligible rights after upgrade. Paid fair-use storage has no automatic numeric rejection absent a recorded contract limit.

## Consequences
A capacity change never makes a private resource public.

## Acceptance criteria
- **Given** two active Core seats, **When** the ninth and tenth Guests accept in order, **Then** only the ninth fits.
- **Given** six active Spaces downgrade to Free, **When** the sixth is read, **Then** it stays visible within its old rights but cannot be edited.
- **Given** an upgrade restores capacity, **When** access is recalculated, **Then** only still-authorized users regain editing.
