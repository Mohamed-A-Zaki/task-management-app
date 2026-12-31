# PRD-064: An internal link never grants access

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-309](PRD-309-r1-sharing-authority.md), [PRD-065](PRD-065-share-revocation.md)

## Context
People copy links to coordinate work. A link can reach an unintended recipient.

## Options offered and your choice
The user adopted [ClickUp sharing behavior](https://help.clickup.com/hc/en-us/articles/6309266954263-Share-Spaces-Folders-Subfolders-Lists-and-tasks) within the [product rules](../../ref/BUSINESS.md).

## Decision
Opening a copied internal link requires existing effective access to its target. Copying or forwarding the link creates no grant.

## Consequences
Separate publishing rules for Docs and Forms belong to [FEAT-037](../features/FEAT-037-wikis-and-publishing.md) and [FEAT-038](../features/FEAT-038-forms.md). Internal links follow [PRD-059](PRD-059-hidden-items.md).

## Acceptance criteria
- **Given** a recipient with view permission, **When** they follow an internal link, **Then** the item opens with view access.
- **Given** an unauthorized recipient, **When** they open a forwarded internal link, **Then** the item appears nonexistent.
- **Given** a recipient whose last grant was revoked, **When** they reuse an old link, **Then** the item remains unavailable.
