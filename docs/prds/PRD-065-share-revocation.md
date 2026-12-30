# PRD-065: Removing a direct grant immediately recalculates access

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-046](PRD-046-membership-removal.md), [PRD-052](PRD-052-team-removal.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-059](PRD-059-hidden-items.md), [PRD-062](PRD-062-access-sources.md), [PRD-064](PRD-064-internal-links.md)

## Context
A recipient may have independent access paths. Removing one grant must not revoke unrelated rights.

## Options offered and your choice
The user adopted [ClickUp sharing behavior](https://help.clickup.com/hc/en-us/articles/6309266954263-Share-Spaces-Folders-Subfolders-Lists-and-tasks) within the [product rules](../../ref/BUSINESS.md).

## Decision
When an authorized manager removes a direct share, immediately resolve remaining access under [PRD-057](PRD-057-permission-precedence.md). If no access remains the item disappears immediately. Revocation alone never removes workspace membership.

## Consequences
Removing a narrower direct grant can reveal a broader remaining permission. A manager must distinguish share revocation from membership removal.

## Acceptance criteria
- **Given** an individual edit grant and a remaining team view grant, **When** the individual grant is removed, **Then** the recipient retains only view.
- **Given** a direct view restriction over inherited edit, **When** the direct grant is removed, **Then** inherited edit becomes effective again.
- **Given** a sole grant to a private item, **When** the manager revokes it, **Then** the item immediately disappears from listings and direct links fail while membership remains.
