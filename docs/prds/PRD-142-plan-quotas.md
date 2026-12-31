# PRD-142: Workspace quotas constrain additional use without deleting excess

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-310](PRD-310-r1-guest-sharing-limits.md), [PRD-311](PRD-311-r1-space-creation.md), [PRD-116](PRD-116-attachment-size.md), [PRD-350](PRD-350-r2-doc-publishing-and-direct-guest-access-remain-distinct.md), [PRD-354](PRD-354-r2-guest-permissions-and-seat-checks-follow-the-commercial.md), [PRD-355](PRD-355-r2-all-space-activation-paths-share-the-commercial-cap.md)

## Context
A downgrade can leave more resources than the target tier permits. Existing information must survive.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-030-plan-entitlements.md). Project-specific limits come from the brief.

## Decision
Free has 100 MB total storage and five Spaces. Paid plans allow unlimited Spaces and fair-use storage. Guest caps are three on Free, five plus two per member on Core, ten plus five per member on Business and contractual on Enterprise. Preserve excess resources read-only on downgrade and refuse additions beyond a limit.

## Consequences
Normal editing remains subject to plan eligibility and available capacity.

## Acceptance criteria
- **Given** two Core members, **When** guest capacity is evaluated, **Then** nine Guests are allowed.
- **Given** five Free Spaces, **When** a sixth is requested, **Then** creation is refused.
- **Given** a downgrade leaves excess data, **When** a user opens the excess, **Then** it remains readable without edits.
