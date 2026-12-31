# PRD-216: Space activation consumes capacity once

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-009](../features/FEAT-009-spaces-and-folders.md)
- **Related:** [PRD-311](PRD-311-r1-space-creation.md), [PRD-073](PRD-073-active-space-limit.md), [PRD-313](PRD-313-r1-location-archive.md), [PRD-315](PRD-315-r1-restoration-destination.md), [PRD-142](PRD-142-plan-quotas.md), [PRD-355](PRD-355-r2-all-space-activation-paths-share-the-commercial-cap.md)

## Context
Creation and restoration compete for the same slot. Archived Spaces must not reserve active capacity.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
At completion recheck the active count for creation, restoration and unarchiving together. Admit only operations that fit. A losing request keeps its original state and can retry after capacity is released.

## Consequences
Archived or deleted work survives contention.

## Acceptance criteria
- **Given** four active Free Spaces, **When** creation and unarchive race, **Then** exactly one succeeds and five are active.
- **Given** the fifth is archived, **When** a pending activation retries, **Then** one slot is available.
- **Given** five are active, **When** a restoration fails, **Then** the deleted Space remains recoverable during retention.
