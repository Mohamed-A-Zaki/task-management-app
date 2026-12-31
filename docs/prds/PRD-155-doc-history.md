# PRD-155: Document history covers 90 days

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-036](../features/FEAT-036-collaborative-docs.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md)

## Context
Teams need to review older wording. History must respect current permissions.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-036-collaborative-docs.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/14235667017495-Docs-Hub) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Keep prior document versions available for review for 90 days after each revision. Current document access governs history.

## Consequences
Viewing an older version does not replace the live page.

## Acceptance criteria
- **Given** a new revision, **When** a permitted reader opens history, **Then** the previous text is available.
- **Given** a version older than 90 days, **When** the history window is queried, **Then** it falls outside retention.
- **Given** a former reader, **When** they open an old revision link, **Then** access is denied.
