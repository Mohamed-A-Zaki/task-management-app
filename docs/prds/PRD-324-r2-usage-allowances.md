# PRD-324: Commercial allowances are maintained per Workspace

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-310](PRD-310-r1-guest-sharing-limits.md), [PRD-345](PRD-345-r2-entitlement-resolution.md), supersedes [PRD-143](PRD-143-usage-allowances.md) for R2

## Context
Commercial tiers may include capabilities that are not available at launch. Their allowances need a separate activation boundary.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Apply the active Workspace tier to each metered capability only when that capability is released. A commercial subscription cannot enable an unreleased meter or share its balance with another Workspace.

## Consequences
No subscription grants unused future allowances in advance.

## Acceptance criteria
- **Given** two Workspaces, **When** one changes plan, **Then** the other retains its allowances.
- **Given** an unreleased capability, **When** a subscription changes, **Then** it remains unavailable.
- **Given** an empty allowance, **When** a new use is requested, **Then** it is refused.
