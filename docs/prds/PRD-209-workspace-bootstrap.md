# PRD-209: Beta onboarding uses fixed starter templates

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-004](../features/FEAT-004-workspace-lifecycle.md)
- **Related:** [PRD-032](PRD-032-workspace-onboarding.md), [PRD-035](PRD-035-ownership-transfer.md), [PRD-036](PRD-036-owner-departure.md), [PRD-038](PRD-038-workspace-recovery.md)

## Context
Onboarding precedes the reusable library. Owners must survive concurrent lifecycle changes.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Use fixed starter templates until the library ships. Initialize the first Space and sole Owner together. Retrying an interrupted creation returns the same completed Workspace. Apply ownership transfer, deletion and restoration to the current owner only and preserve the owner reference throughout recovery.

## Consequences
Onboarding does not depend on the later template release.

## Acceptance criteria
- **Given** a beta creator, **When** they choose a starter, **Then** one owned Workspace and first Space appear.
- **Given** a completed creation is retried, **When** the result returns, **Then** no duplicate Space appears.
- **Given** a transfer completed first, **When** the former owner requests deletion, **Then** the request fails.
