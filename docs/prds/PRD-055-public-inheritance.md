# PRD-055: Public items inherit their parent's effective permission

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-007](../features/FEAT-007-access-inheritance.md)
- **Related:** [PRD-039](PRD-039-workspace-roles.md), [PRD-306](PRD-306-r1-restricted-roles.md), [PRD-054](PRD-054-permission-levels.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-057](PRD-057-permission-precedence.md)

## Context
A public child may sit beneath a restricted container. Public visibility must respect that context.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md).

## Decision
Public items inherit the effective permission of their parent unless a nearer grant applies. Members default to full on accessible public work in the absence of a more specific restriction.

## Consequences
Public status does not open a restricted ancestor or remove role restrictions.

## Acceptance criteria
- **Given** a Member with no narrower restriction, **When** they access public workspace work, **Then** their default access is full.
- **Given** a parent restricted to comment, **When** the user opens a public child with no local grant, **Then** only comment and view are allowed.
- **Given** an inaccessible parent with a public child, **When** the user has no separate child grant, **Then** the child remains hidden.
