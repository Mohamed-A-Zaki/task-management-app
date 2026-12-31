# PRD-190: Eligible Workspaces deliver signed webhook events

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-056](../features/FEAT-056-developer-access.md)
- **Related:** [PRD-323](PRD-323-r2-plan-access.md), [PRD-059](PRD-059-hidden-items.md), [PRD-366](PRD-366-r4-communication-and-webhook-entitlements-use-the-tier-catalog.md)

## Context
External subscribers need to identify authentic events. A subscription cannot widen disclosure.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-056-developer-access.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6303422883095-Create-your-own-app-with-the-ClickUp-API) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Business and Enterprise can subscribe to signed webhook deliveries for permitted events. Only deliver within active subscription scope and current permissions.

## Consequences
A disabled subscription stops future event delivery.

## Acceptance criteria
- **Given** an active eligible subscription, **When** a matching event occurs, **Then** a signed delivery is produced.
- **Given** an unrelated event, **When** the subscription is evaluated, **Then** no delivery is produced.
- **Given** a revoked subscription, **When** another event occurs, **Then** no new delivery is sent.
