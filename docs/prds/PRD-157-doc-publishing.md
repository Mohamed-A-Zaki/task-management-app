# PRD-157: Publishing controls which document content leaves the Workspace

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-037](../features/FEAT-037-wikis-and-publishing.md)
- **Related:** [PRD-309](PRD-309-r1-sharing-authority.md), [PRD-059](PRD-059-hidden-items.md), [PRD-354](PRD-354-r2-guest-permissions-and-seat-checks-follow-the-commercial.md)

## Context
External readers need portable documents. Linked private work remains protected.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-037-wikis-and-publishing.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6328174371351-Intro-to-Docs) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Authorized sharers can publish or revoke a public link. Export permitted pages as PDF or Markdown without exposing restricted linked content.

## Consequences
Revocation prevents future use of the public link.

## Acceptance criteria
- **Given** an active public link, **When** a visitor follows it, **Then** published content opens.
- **Given** an authorized export, **When** Markdown or PDF is selected, **Then** the corresponding document is produced.
- **Given** a revoked public link, **When** a visitor retries, **Then** the public page is unavailable.
