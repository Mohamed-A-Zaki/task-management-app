# PRD-344: Beta protection limits apply without commercial quotas

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-027](../features/FEAT-027-platform-support.md)
- **Related:** [PRD-032](PRD-032-workspace-onboarding.md), [PRD-317](PRD-317-r1-space-tools.md), [PRD-209](PRD-209-workspace-bootstrap.md), [PRD-117](PRD-117-attachment-scan.md), [PRD-233](PRD-233-attachment-capacity.md), supersedes [PRD-249](PRD-249-beta-access.md) for R1

## Context
R1 precedes paid subscriptions. Production quotas must not run prematurely.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Every R1 Workspace uses beta. No ordinary plan caps apply. Limit total storage to 10 GB, individual files to 100 MB and application requests to 100 per UTC minute per Workspace. This protects the application without enabling public developer access.

## Consequences
A beta Workspace may create a sixth Space without starting a subscription.

## Acceptance criteria
- **Given** five beta Spaces exist, **When** a sixth is created, **Then** it succeeds.
- **Given** a 100 MB file fills storage to exactly 10 GB, **When** the upload passes scanning, **Then** it fits.
- **Given** an extra byte, a file over 100 MB or request 101 in a minute, **When** the relevant limit is checked, **Then** the excess is rejected.
- **Given** 100 requests have been accepted in the current minute, **When** another application request arrives, **Then** the excess request is refused.
