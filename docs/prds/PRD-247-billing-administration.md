# PRD-247: Owner and Admin can manage subscriptions

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-029](../features/FEAT-029-subscriptions.md)
- **Related:** [PRD-033](PRD-033-workspace-owner.md), [PRD-039](PRD-039-workspace-roles.md), [PRD-304](PRD-304-subscription-rates.md), [PRD-140](PRD-140-billing-grace.md)

## Context
Financial responsibility stays with the Owner. Administrators also need the billing functions in the role matrix.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Owner and Admin may inspect invoices, change billing cycle or plan, update payment details, manage seats and schedule cancellation. Show the effective date and amount before confirmation. Renewal charges the selected cycle at the next boundary unless cancelled. Cancellation or voluntary downgrade applies at the end of the paid period. At trial expiry without a paid selection fall back to Free. A failed renewal follows the existing grace rule.

## Consequences
Billing cannot transfer ownership or delete a Workspace.

## Acceptance criteria
- **Given** an Admin confirms cancellation, **When** the paid period ends, **Then** no renewal occurs and Free preservation applies.
- **Given** a trial ends without a purchase, **When** the next request runs, **Then** Free limits apply without a charge.
- **Given** a Member or recently demoted Admin, **When** they confirm a pending renewal change, **Then** no billing change occurs.
