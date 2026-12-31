# PRD-252: Meter resets use fixed Workspace-wide UTC windows

- **Status:** Superseded by [PRD-346](PRD-346-r2-usage-windows.md)
- **Release successors:** R2 [PRD-346](PRD-346-r2-usage-windows.md), R3 [PRD-368](PRD-368-r3-successful-automation-actions-use-monthly-utc-allowances.md), R4 [PRD-369](PRD-369-r4-public-developer-requests-share-a-workspace-minute-window.md), R5 [PRD-370](PRD-370-r5-ai-capacity-follows-active-eligible-seats-and-utc.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-143](PRD-143-usage-allowances.md), [PRD-178](PRD-178-action-metering.md), [PRD-189](PRD-189-developer-authorization.md), [PRD-195](PRD-195-credit-pool.md)

## Context
Different devices can use different timezones. A shared allowance needs a common clock.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Meter API requests across tokens in a Workspace per UTC clock minute. Monthly AI and automation windows begin at 00:00 UTC on day one. Do not carry unused allowance forward. Apply current tier and active non-Guest seats to monthly credit capacity minus already consumed units, floored at zero. Recompute after a change without resetting consumption. Reject excess and show the next reset. Count each accepted logical charge once.

## Consequences
Adding a token or briefly removing a seat cannot refresh spent units.

## Acceptance criteria
- **Given** each tier at one below its published cap, **When** two one-unit uses compete, **Then** one succeeds and one is limited.
- **Given** the next UTC period starts, **When** first use arrives, **Then** only the new allowance applies.
- **Given** a downgrade falls below usage, **When** the former user rejoins, **Then** consumption remains recorded without a negative pool.
