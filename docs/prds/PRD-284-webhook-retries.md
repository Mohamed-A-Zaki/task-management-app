# PRD-284: Signed event delivery preserves one logical identity through retries

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-056](../features/FEAT-056-developer-access.md)
- **Related:** [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-177](PRD-177-automation-history.md), [PRD-190](PRD-190-webhook-delivery.md), [PRD-329](PRD-329-r1-access-recheck.md), [PRD-369](PRD-369-r4-public-developer-requests-share-a-workspace-minute-window.md)

## Context
A receiver can acknowledge late. Permission may expire during retry.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Owners and Admins manage scoped Workspace subscriptions for task creation, update, deletion and comments within their own readable locations. Sign each delivery and retain the same event identity across attempts. Use the initial delivery plus up to three retries for temporary failures, respecting receiver retry timing. Stop on permanent rejection or revoked authority. Show the final outcome and allow an authorized replay of the same identity. Receivers may see duplicates and must count the identity once. A departing creator pauses delivery pending authorized reassignment.

## Consequences
No retry can restore stale payload permissions.

## Acceptance criteria
- **Given** a temporary failure clears, **When** the receiver acknowledges a retry, **Then** the same event identity is recorded once.
- **Given** all attempts fail, **When** the last attempt finishes, **Then** the manager sees the terminal failure.
- **Given** scope is revoked between attempts, **When** the next delivery becomes due, **Then** nothing is sent.
