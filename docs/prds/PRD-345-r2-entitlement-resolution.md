# PRD-345: Tier fallback follows release eligibility

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-323](PRD-323-r2-plan-access.md), [PRD-142](PRD-142-plan-quotas.md), [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-331](PRD-331-r1-guest-boundaries.md), [PRD-334](PRD-334-r1-task-identifiers.md), supersedes [PRD-250](PRD-250-entitlement-resolution.md) for R2

## Context
Release order and plan availability are independent. Missing entries should not become arbitrary paid restrictions.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Check release, minimum plan, remaining quota, enabled tool and current permission in order. Released features without an explicit paid minimum are available on all plans, including estimates, priorities, tags, custom IDs and basic history. Entitlements never grant item rights.

## Consequences
Entitlement and permission checks remain independent.

## Acceptance criteria
- **Given** a Free Space enables custom IDs, **When** an eligible user opens a task, **Then** the ID is available.
- **Given** a paid capability has not shipped, **When** activation is requested, **Then** it stays unavailable.
- **Given** a higher plan lacks an item grant, **When** a user opens the item, **Then** access is denied.
