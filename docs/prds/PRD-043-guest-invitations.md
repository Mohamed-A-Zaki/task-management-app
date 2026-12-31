# PRD-043: Members can invite guests through authorized sharing

- **Status:** Superseded by [PRD-210](PRD-210-scoped-invitations.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-040](PRD-040-restricted-roles.md), [PRD-042](PRD-042-invitation-scope.md), [PRD-045](PRD-045-invitation-acceptance.md)

## Context
A project contributor may need outside input. Their sharing authority applies to specific work.

## Options offered and your choice
The user adopted [ClickUp guest invitations](https://help.clickup.com/hc/en-us/articles/6310022323991-Guest-type-user-roles) subject to the permission to share.

## Decision
Members and Limited Members can invite a Guest from a guest-eligible item they have permission to share. This permission does not extend to general invitations.

## Consequences
A user who can read an item may still lack permission to share it.

## Acceptance criteria
- **Given** a Member allowed to share a Task, **When** they invite a Guest from it, **Then** a scoped invitation is created.
- **Given** a Limited Member allowed to share a List, **When** they invite a Guest from it, **Then** the invitation covers that List.
- **Given** a Member with read-only access, **When** they attempt a Guest invitation, **Then** no invitation is sent.
- **Given** a contributor with Space sharing permission, **When** they attempt to share the entire Space with a Guest, **Then** the scope is rejected.
