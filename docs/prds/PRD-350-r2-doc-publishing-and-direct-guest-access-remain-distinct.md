# PRD-350: Doc publishing and direct Guest access remain distinct

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-037](../features/FEAT-037-wikis-and-publishing.md)
- **Related:** [PRD-306](PRD-306-r1-restricted-roles.md), [PRD-310](PRD-310-r1-guest-sharing-limits.md), [PRD-330](PRD-330-r1-public-publishing.md), [PRD-157](PRD-157-doc-publishing.md), [PRD-260](PRD-260-wiki-review.md), supersedes [PRD-040](PRD-040-restricted-roles.md), [PRD-063](PRD-063-guest-sharing-limits.md), [PRD-214](PRD-214-public-publishing.md) for R2

## Context
External collaborators need project-specific access. Internal contributors may also work within a limited scope.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Allow explicitly shared Docs within restricted roles and tier ceilings. Only an Owner, Admin or Member with full rights may confirm or revoke a reviewed read-only public Doc snapshot. Apply the publication exclusions to every page.

## Consequences
Opening a shared Doc does not authorize public publication.

## Acceptance criteria
- **Given** a Guest has a direct Doc share, **When** they open it, **Then** only permitted pages appear.
- **Given** a full Member revokes publication, **When** a visitor reloads, **Then** the public snapshot disappears.
- **Given** a Guest has full item rights, **When** they attempt publishing, **Then** no public link is issued.
