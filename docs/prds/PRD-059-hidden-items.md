# PRD-059: Unavailable items appear nonexistent

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-007](../features/FEAT-007-access-inheritance.md)
- **Related:** [PRD-046](PRD-046-membership-removal.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-307](PRD-307-r1-private-administration.md), [PRD-308](PRD-308-r1-primary-list-access.md)

## Context
The existence of a restricted item can itself reveal information. Discovery and direct navigation must respect the same decision.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md).

## Decision
An item without effective access is omitted from search results and listings. A direct request presents the same missing-item outcome as a nonexistent item.

## Consequences
A saved link cannot bypass revocation or disclose an inaccessible item's identity.

## Acceptance criteria
- **Given** a user with view access, **When** they follow a valid item link, **Then** the item opens.
- **Given** access has been revoked, **When** the user follows a previously working link, **Then** the result matches a nonexistent item.
- **Given** an inaccessible item matches the search exactly, **When** the user searches or browses the location, **Then** the item is absent from both results and listings.
