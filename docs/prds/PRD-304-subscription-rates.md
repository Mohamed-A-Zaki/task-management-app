# PRD-304: The Workspace cycle sets the seat price

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-029](../features/FEAT-029-subscriptions.md)
- **Related:** [PRD-033](PRD-033-workspace-owner.md), [PRD-140](PRD-140-billing-grace.md), [PRD-247](PRD-247-billing-administration.md), [PRD-248](PRD-248-seat-adjustments.md), supersedes [PRD-139](PRD-139-seat-billing.md)

## Context
Billing authority and pricing are separate. Seat changes should use the same basis as renewal. This decision supersedes [PRD-139](PRD-139-seat-billing.md).

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Charge per active paid seat for the Workspace. Monthly USD rates are Free 0, Core 12 and Business 25. Annual commitments use monthly equivalents of Free 0, Core 9 and Business 17 multiplied by twelve. Enterprise uses its contract. Guests are never billable. Apply the separate billing authority and seat adjustment rules to renewals and changes.

## Consequences
The Owner remains responsible while authorized Admins can manage billing.

## Acceptance criteria
- **Given** two Core seats renew monthly, **When** the invoice is generated, **Then** the base total is USD 24.
- **Given** one Core and one Business Workspace each renew one annual seat, **When** invoices are generated, **Then** the totals are USD 108 and USD 204 respectively.
- **Given** a Guest joins a Free Workspace, **When** the invoice is calculated, **Then** the charge stays zero.
