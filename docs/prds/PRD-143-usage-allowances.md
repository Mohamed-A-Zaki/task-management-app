# PRD-143: Metered allowances follow the active plan

- **Status:** Superseded by [PRD-324](PRD-324-r2-usage-allowances.md)
- **Release successors:** R2 [PRD-324](PRD-324-r2-usage-allowances.md), R3 [PRD-368](PRD-368-r3-successful-automation-actions-use-monthly-utc-allowances.md), R4 [PRD-369](PRD-369-r4-public-developer-requests-share-a-workspace-minute-window.md), R5 [PRD-370](PRD-370-r5-ai-capacity-follows-active-eligible-seats-and-utc.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-063](PRD-063-guest-sharing-limits.md)

## Context
Automation, AI and API consumption have different units. The tier order is Free, Core, Business, Enterprise.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-030-plan-entitlements.md). Project-specific limits come from the brief.

## Decision
Monthly successful automation action limits are 100, 1000, 10000 and 250000 per Workspace. Monthly pooled AI allowances per user are 0, 500, 1500 and 3000 credits. API limits per minute are 100, 100, 1000 and 10000 requests respectively.

## Consequences
A unit consumed in one category does not spend another allowance.

## Acceptance criteria
- **Given** two Business users, **When** the monthly AI allocation is calculated, **Then** the pool receives 3000 credits.
- **Given** 100 Free automation actions used, **When** another action is requested this month, **Then** no further action is available.
- **Given** a Core client at 100 requests in a minute, **When** another request arrives within that allowance window, **Then** the excess request is limited.
