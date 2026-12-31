# PRD-056: Private items stop inherited access from above

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-007](../features/FEAT-007-access-inheritance.md)
- **Related:** [PRD-306](PRD-306-r1-restricted-roles.md), [PRD-055](PRD-055-public-inheritance.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-307](PRD-307-r1-private-administration.md), [PRD-059](PRD-059-hidden-items.md)

## Context
Teams keep confidential work under otherwise accessible locations. Sharing one task should not expose neighboring work.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md).

## Decision
A private item blocks access inherited from its parent. Access requires an applicable share on the private item, subject to [PRD-307](PRD-307-r1-private-administration.md). Direct access to a child alone gives no rights to its parent or siblings.

## Consequences
A public descendant may inherit from the private item only where access exists under [PRD-055](PRD-055-public-inheritance.md).

## Acceptance criteria
- **Given** full access to a Folder, **When** an unshared private List is inside it, **Then** the List remains inaccessible.
- **Given** a private List shared at view level, **When** the recipient opens a public child without overrides, **Then** the recipient can read it.
- **Given** a single shared task inside an unshared List, **When** the recipient opens the task then requests its parent or sibling, **Then** only the task is accessible.
