# PRD-330: Public task publication requires explicit audience confirmation

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-309](PRD-309-r1-sharing-authority.md), [PRD-310](PRD-310-r1-guest-sharing-limits.md), [PRD-064](PRD-064-internal-links.md), [PRD-066](PRD-066-external-sharing.md), supersedes [PRD-214](PRD-214-public-publishing.md) for R1

## Context
An internal link is not a public grant. Publishing requires both role and resource authority.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Only an Owner, Admin or Member with full task rights may explicitly publish or revoke a read-only task snapshot. Preview exposed fields. Exclude private descendants, attachments, internal comments, member details and private links. Recheck each visit and invalidate revoked links. Unpublished external sharing requires verified acceptance.

## Consequences
Publishing a task never enrolls a visitor in the Workspace.

## Acceptance criteria
- **Given** a full Member publishes a task, **When** a visitor opens the link, **Then** only confirmed public fields are readable.
- **Given** the link is revoked, **When** the same visitor reloads, **Then** content is unavailable.
- **Given** a Limited Member with full rights, **When** they try publishing, **Then** no public link is created.
