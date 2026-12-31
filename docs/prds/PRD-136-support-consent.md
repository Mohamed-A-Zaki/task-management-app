# PRD-136: Support access requires recorded permission

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-027](../features/FEAT-027-platform-support.md)
- **Related:** [PRD-307](PRD-307-r1-private-administration.md)

## Context
A support request may need content inspection. A request alone is insufficient.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-027-platform-support.md). Project-specific limits come from the brief.

## Decision
Support may inspect Workspace content only with recorded permission covering the requested Workspace and scope. Record the approval and access for review.

## Consequences
A grant for one Workspace does not cover another.

## Acceptance criteria
- **Given** recorded permission for an item, **When** support opens that item, **Then** access is recorded.
- **Given** a different Workspace, **When** the same grant is presented, **Then** access is denied.
- **Given** withdrawn permission, **When** support requests content again, **Then** the request is denied.
