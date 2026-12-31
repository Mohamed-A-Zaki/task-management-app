# PRD-156: Verified knowledge remains subject to editing restrictions

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-037](../features/FEAT-037-wikis-and-publishing.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md)

## Context
Teams distinguish reviewed knowledge from drafts. A verification marker is not edit permission.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-037-wikis-and-publishing.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6328174371351-Intro-to-Docs) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Authorized maintainers can designate a Doc as a Wiki, verify reviewed content and protect pages against unauthorized edits. Verification is visible to readers.

## Consequences
Protection applies even when a page is widely shared.

## Acceptance criteria
- **Given** a reviewed Wiki, **When** a maintainer verifies it, **Then** readers see verification.
- **Given** an unverified page, **When** a reader opens it, **Then** no verification is implied.
- **Given** a protected page, **When** an unauthorized edit is attempted, **Then** the text stays intact.
