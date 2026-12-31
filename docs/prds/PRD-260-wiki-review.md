# PRD-260: Verification applies to a specific published revision

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-037](../features/FEAT-037-wikis-and-publishing.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-156](PRD-156-wiki-verification.md), [PRD-157](PRD-157-doc-publishing.md), [PRD-330](PRD-330-r1-public-publishing.md), [PRD-350](PRD-350-r2-doc-publishing-and-direct-guest-access-remain-distinct.md), [PRD-351](PRD-351-r2-public-forms-are-submission-only.md)

## Context
A verified label can outlive its evidence. Public links and exports must respect nested restrictions.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/22082137400471-Create-a-wiki). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
A full document manager may verify, renew or revoke a reviewed revision. Any content edit or restore clears its current verification until re-reviewed. Public publication additionally requires a permitted Workspace role. Include only explicitly published readable descendants in public copies. Recheck each page before private export and public link delivery.

## Consequences
Review never grants additional access.

## Acceptance criteria
- **Given** a manager verifies a revision, **When** a reader opens it, **Then** its reviewed status is visible.
- **Given** an editor changes one block, **When** the reader returns, **Then** verification requires renewal.
- **Given** a nested page is restricted, **When** the parent is exported publicly, **Then** the child and its metadata are absent.
