# PRD-214: Public publication is separate from named sharing

- **Status:** Superseded by [PRD-330](PRD-330-r1-public-publishing.md)
- **Release successors:** R1 [PRD-330](PRD-330-r1-public-publishing.md), R2 [PRD-350](PRD-350-r2-doc-publishing-and-direct-guest-access-remain-distinct.md), R2 [PRD-351](PRD-351-r2-public-forms-are-submission-only.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-061](PRD-061-sharing-authority.md), [PRD-063](PRD-063-guest-sharing-limits.md), [PRD-064](PRD-064-internal-links.md), [PRD-066](PRD-066-external-sharing.md), [PRD-157](PRD-157-doc-publishing.md), [PRD-158](PRD-158-form-submission.md)

## Context
An internal link is not a public grant. Publishing requires both role and resource authority.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/10552031987735-Intro-to-tasks). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Only Owner, Admin or Member with full target rights can explicitly publish or revoke a public link. Support read-only task and Doc snapshots of permitted content and submission-only Forms. Show the exposed fields before confirmation. Exclude private descendants, attachments, internal comments, member details and linked private work. Recheck publication on each visit and invalidate revoked links. Unpublished sharing requires verified acceptance.

## Consequences
Public visitors gain no Workspace membership or edit access.

## Acceptance criteria
- **Given** a full Member publishes a task, **When** a visitor opens the link, **Then** only confirmed public fields are readable.
- **Given** the link is revoked, **When** the same visitor reloads, **Then** content is unavailable.
- **Given** a Limited Member with full rights, **When** they try publishing, **Then** no public link is created.
