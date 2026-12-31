# PRD-248: Seat charges use the remaining portion of the current period

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-029](../features/FEAT-029-subscriptions.md)
- **Related:** [PRD-304](PRD-304-subscription-rates.md), [PRD-142](PRD-142-plan-quotas.md), [PRD-324](PRD-324-r2-usage-allowances.md)

## Context
Seat changes may occur at any instant. Guests and pending invitations are distinct from active seats.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Count each active Owner, Admin, Member and Limited Member once. Exclude Guests and pending invitations. For added paid seats multiply the full cycle seat price by the remaining UTC seconds divided by total cycle seconds. Round the final line to cents, half up. Removed seats stay paid and reusable until renewal, then renew only active seats. A replacement using a paid vacancy incurs no second charge. Contract terms govern Enterprise prices.

## Consequences
A role change alone cannot duplicate a seat.

## Acceptance criteria
- **Given** a monthly Core seat added halfway through a cycle, **When** billing completes, **Then** the extra charge is USD 6.
- **Given** a vacated seat is filled before renewal, **When** the invoice refreshes, **Then** no new seat charge appears.
- **Given** a pending invitation is cancelled, **When** the bill runs, **Then** it contributes no seat or credit allocation.
