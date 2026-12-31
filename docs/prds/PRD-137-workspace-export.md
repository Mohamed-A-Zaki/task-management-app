# PRD-137: Workspace export respects current disclosure rights

- **Status:** Superseded by [PRD-322](PRD-322-r1-workspace-export.md)
- **Release successors:** R1 [PRD-322](PRD-322-r1-workspace-export.md), R2 [PRD-362](PRD-362-r2-document-discovery-and-exports-recheck-page-access.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-028](../features/FEAT-028-export-and-audit.md)
- **Related:** [PRD-058](PRD-058-private-administration.md), [PRD-059](PRD-059-hidden-items.md)

## Context
A Workspace may need a portable copy. Export must preserve privacy.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-028-export-and-audit.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310786693015-How-do-I-export-my-Workspace-s-data) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
An authorized Workspace export covers all Workspace data the requester may export. Recheck access before providing the result and exclude private material outside the grant.

## Consequences
A broader export requires the corresponding authority.

## Acceptance criteria
- **Given** authorized content across Lists, **When** a Workspace export completes, **Then** the permitted Lists are included.
- **Given** a restricted document, **When** the requester lacks access, **Then** its contents are absent.
- **Given** export authority revoked, **When** the result is requested, **Then** delivery is denied.
