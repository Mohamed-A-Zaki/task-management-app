# PRD-250: Unlisted released capabilities default to all plans

- **Status:** Superseded by [PRD-345](PRD-345-r2-entitlement-resolution.md)
- **Release successors:** R2 [PRD-345](PRD-345-r2-entitlement-resolution.md), R3 [PRD-365](PRD-365-r3-planning-entitlements-inherit-lower-tiers.md), R4 [PRD-366](PRD-366-r4-communication-and-webhook-entitlements-use-the-tier-catalog.md), R5 [PRD-367](PRD-367-r5-enterprise-services-and-ai-usage-have-distinct-gates.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-083](PRD-083-space-tools.md), [PRD-141](PRD-141-plan-access.md), [PRD-142](PRD-142-plan-quotas.md), [PRD-143](PRD-143-usage-allowances.md), [PRD-215](PRD-215-guest-boundaries.md), [PRD-220](PRD-220-task-identifiers.md)

## Context
Release order and plan availability are independent. Missing entries should not become arbitrary paid restrictions.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Check release first, then explicit minimum plan, remaining quota, enabled tool and current permission. Unlisted capabilities are available on all plans after release. This includes Sprints, points, estimates, priorities, tags, calls, custom IDs and basic audit. Sprint reports and private views retain explicit Business gating. AI still needs sufficient credits. Inherited paid benefits never override authorization.

## Consequences
A switch cannot unlock an unreleased or exhausted capability.

## Acceptance criteria
- **Given** a Free Space after Sprint release, **When** Sprints are enabled, **Then** basic Sprints work without reports.
- **Given** a paid tier includes a later feature, **When** the earlier release loads, **Then** that feature stays unavailable.
- **Given** a Free user with zero credits, **When** they request generation, **Then** no paid operation starts.
