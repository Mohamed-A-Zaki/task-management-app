# PRD-382: Beta Workspaces enter the Business trial once

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-344](PRD-344-r1-beta-access.md), [PRD-140](PRD-140-billing-grace.md), [PRD-251](PRD-251-downgrade-preservation.md), supersedes [PRD-249](PRD-249-beta-access.md) for R2

## Context
R1 precedes paid subscriptions. Production quotas must not run prematurely.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Transition existing beta Workspaces into the Business trial exactly once at paid launch. Apply the chosen plan or Free on expiry without automatic charges and preserve excess data under the downgrade policy.

## Consequences
Replaying the launch transition cannot grant a second trial.

## Acceptance criteria
- **Given** a beta Workspace transitions, **When** the trial starts, **Then** Business benefits are available.
- **Given** transition is replayed, **When** the trial is checked, **Then** its end does not move.
- **Given** no plan is purchased, **When** the trial ends, **Then** Free applies without deletion or automatic charge.
