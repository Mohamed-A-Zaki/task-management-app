# PRD-058: Workspace authority alone does not expose private items

- **Status:** Superseded by [PRD-307](PRD-307-r1-private-administration.md)
- **Release successors:** R1 [PRD-307](PRD-307-r1-private-administration.md), R5 [PRD-352](PRD-352-r5-exceptional-administration-is-audited-within-the-same-retention.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-007](../features/FEAT-007-access-inheritance.md)
- **Related:** [PRD-033](PRD-033-workspace-owner.md), [PRD-039](PRD-039-workspace-roles.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-059](PRD-059-hidden-items.md)

## Context
Workspace management and access to private work are distinct. Enterprise oversight needs an accountable exception.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md).

## Decision
Owners and Admins require a share for ordinary private access. Only an enabled Enterprise management setting permits exceptional administration of unshared private items. Each exceptional action is recorded in the Audit Log.

## Consequences
The exception is scoped to administration and does not create a general share. Enterprise governance belongs to [FEAT-062](../features/FEAT-062-governance.md).

## Acceptance criteria
- **Given** an Owner with a private share, **When** they open the item, **Then** the share's permission applies.
- **Given** an unshared private item on Enterprise with the setting off, **When** an Admin requests exceptional management, **Then** access is denied.
- **Given** Enterprise with the setting enabled, **When** an Admin performs an exceptional management action, **Then** the action is recorded in the Audit Log.
- **Given** a non-Enterprise workspace, **When** the Owner requests exceptional access to an unshared private item, **Then** the exception is unavailable.
