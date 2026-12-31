# PRD-249: Beta uses release gates and independent protection limits

- **Status:** Superseded by [PRD-344](PRD-344-r1-beta-access.md)
- **Release successors:** R1 [PRD-344](PRD-344-r1-beta-access.md), R4 [PRD-369](PRD-369-r4-public-developer-requests-share-a-workspace-minute-window.md), R2 [PRD-382](PRD-382-r2-beta-workspaces-enter-the-business-trial-once.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-032](PRD-032-workspace-onboarding.md), [PRD-073](PRD-073-active-space-limit.md), [PRD-083](PRD-083-space-tools.md), [PRD-116](PRD-116-attachment-size.md), [PRD-141](PRD-141-plan-access.md), [PRD-142](PRD-142-plan-quotas.md), [PRD-143](PRD-143-usage-allowances.md), [PRD-209](PRD-209-workspace-bootstrap.md)

## Context
R1 precedes paid subscriptions. Production quotas must not run prematurely.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Every R1 Workspace uses beta. Permit released capabilities without ordinary plan caps, with 10 GB total storage, 100 MB per file and 100 requests per UTC minute per Workspace wherever API access is released. This does not release future features. At R2 transition existing beta Workspaces into the Business trial once, then apply the chosen plan or Free without automatic charges. Preserve excess resources.

## Consequences
Beta users can create a sixth active Space.

## Acceptance criteria
- **Given** five beta Spaces exist, **When** a sixth is created, **Then** it succeeds.
- **Given** a 100 MB file fills storage to exactly 10 GB, **When** the upload passes scanning, **Then** it fits.
- **Given** an extra byte, a file over 100 MB or request 101 in a minute, **When** the relevant limit is checked, **Then** the excess is rejected.
