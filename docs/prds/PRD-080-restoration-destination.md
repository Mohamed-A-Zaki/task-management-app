# PRD-080: Recovery returns work to its original location

- **Status:** Superseded by [PRD-315](PRD-315-r1-restoration-destination.md)
- **Release successors:** R1 [PRD-315](PRD-315-r1-restoration-destination.md), R2 [PRD-355](PRD-355-r2-all-space-activation-paths-share-the-commercial-cap.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-068](PRD-068-folder-hierarchy.md), [PRD-073](PRD-073-active-space-limit.md), [PRD-078](PRD-078-location-trash.md), [PRD-079](PRD-079-trash-restoration-rights.md)

## Context
Users rely on the project structure to find restored work. Restoring under an unrelated parent could change access.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md). Restore the original parent first if separately deleted. Assumed default, confirmed by the user in the summary.

## Decision
Restore the deleted location and its contents to their original position in the hierarchy. A separately deleted parent must be restored first. Restoring an active Space cannot exceed the plan limit.

## Consequences
A blocked recovery does not redirect content to another parent or restart retention.

## Acceptance criteria
- **Given** a deleted Folder with its descendants and an available parent, **When** an eligible user restores it, **Then** the Folder and its contents return under the original parent.
- **Given** a List deleted separately before its parent, **When** the user tries to recover the List first, **Then** recovery is blocked until the parent returns.
- **Given** the original parent has been recovered and the List is still recoverable, **When** the eligible user retries, **Then** the List returns there.
- **Given** five active Spaces on Free, **When** an eligible user restores a sixth active Space, **Then** recovery is blocked without moving work elsewhere.
