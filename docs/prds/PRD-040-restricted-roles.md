# PRD-040: Limited Members and Guests see only shared work

- **Status:** Superseded by [PRD-306](PRD-306-r1-restricted-roles.md)
- **Release successors:** R1 [PRD-306](PRD-306-r1-restricted-roles.md), R2 [PRD-350](PRD-350-r2-doc-publishing-and-direct-guest-access-remain-distinct.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-039](PRD-039-workspace-roles.md), [PRD-042](PRD-042-invitation-scope.md), [PRD-210](PRD-210-scoped-invitations.md)

## Context
External collaborators need project-specific access. Internal contributors may also work within a limited scope.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [membership rules](../../ref/BUSINESS.md).

## Decision
Limited Members see only shared content and cannot create Spaces. Guests are external and can access only shared Folders, Lists, Tasks or Docs. Guests cannot view the member directory.

## Consequences
Unshared public workspace content remains unavailable to both roles. Item permissions follow [FEAT-007](../features/FEAT-007-access-inheritance.md) and [FEAT-008](../features/FEAT-008-sharing-and-guests.md).

## Acceptance criteria
- **Given** a Limited Member with one shared List, **When** they browse workspace content, **Then** only shared work is visible.
- **Given** a Limited Member, **When** they request a new Space, **Then** creation is denied.
- **Given** a Guest with a shared Task, **When** they open that Task, **Then** access follows its share without granting unrelated content.
- **Given** a Guest, **When** they request the member directory, **Then** access is denied.
