# PRD-307: Workspace administration alone grants no private access

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-007](../features/FEAT-007-access-inheritance.md)
- **Related:** [PRD-033](PRD-033-workspace-owner.md), [PRD-039](PRD-039-workspace-roles.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-059](PRD-059-hidden-items.md), supersedes [PRD-058](PRD-058-private-administration.md) for R1

## Context
Private access depends on an applicable share. Managing settings alone cannot reveal content.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Owners and Admins need an applicable share for ordinary access to private work. Workspace settings rights do not grant a content preview.

## Consequences
Administrative status cannot substitute for an item grant.

## Acceptance criteria
- **Given** an Owner with a private share, **When** they open the item, **Then** the share's permission applies.
- **Given** an Admin without a share, **When** they open a private item, **Then** the item is unavailable.
- **Given** an Owner loses the last share, **When** they refresh, **Then** private details disappear.
