# PRD-139: The Workspace subscription charges for member seats

- **Status:** Superseded by [PRD-304](PRD-304-subscription-rates.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-029](../features/FEAT-029-subscriptions.md)
- **Related:** [PRD-035](PRD-035-ownership-transfer.md), [PRD-041](PRD-041-membership-administration.md)

## Context
A single subscription covers the Workspace. The billing cycle sets the applicable rate.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-029-subscriptions.md). Project-specific limits come from the brief.

## Decision
The Owner manages monthly or annual renewal. Monthly per-seat USD rates are Free 0, Core 12 and Business 25. Annual commitments use monthly equivalents of 0, 9 and 17 respectively. Enterprise pricing is contractual. Guests are unbilled and new paid seats are prorated for the remaining period.

## Consequences
Seat additions do not restart the billing cycle.

## Acceptance criteria
- **Given** two Core seats billed monthly, **When** renewal occurs, **Then** the base charge is USD 24.
- **Given** one Business seat billed annually, **When** a full year renews, **Then** the base charge is USD 204.
- **Given** a Guest joins mid-cycle, **When** seats are counted, **Then** no billable seat is added.
