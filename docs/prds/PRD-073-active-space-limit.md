# PRD-073: Free workspaces allow five active Spaces

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-009](../features/FEAT-009-spaces-and-folders.md)
- **Related:** [PRD-032](PRD-032-workspace-onboarding.md), [PRD-311](PRD-311-r1-space-creation.md), [PRD-355](PRD-355-r2-all-space-activation-paths-share-the-commercial-cap.md)

## Context
A plan limit applies to the entire workspace. Archiving work must free capacity without allowing restoration to exceed the limit.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md). Only active Spaces count, including the initial template Space. Restoration cannot exceed the cap. Assumed default, confirmed by the user in the summary.

## Decision
Free allows up to 5 active Spaces per workspace, including the initial Space created from a template. Archived Spaces do not count. Creation or restoration that would exceed this limit is blocked. Paid plans have no numerical Space limit.

## Consequences
Archiving frees capacity for creation or restoration. Plan enforcement belongs to [FEAT-030](../features/FEAT-030-plan-entitlements.md).

## Acceptance criteria
- **Given** a new Free workspace, **When** onboarding creates the first Space from a template, **Then** one of five active slots is used.
- **Given** four active Spaces on Free, **When** one more is created, **Then** five are active.
- **Given** five active Spaces on Free, **When** another creation or restoration is attempted, **Then** the action is blocked and five remain active.
- **Given** five active Spaces on Free, **When** one is archived and another restored, **Then** the active count returns to five.
- **Given** five active Spaces on a paid plan, **When** an authorized user creates a sixth, **Then** the numerical limit does not block creation.
