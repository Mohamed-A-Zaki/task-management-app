# PRD-331: Beta Guests receive scoped item rights without ordinary quotas

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-306](PRD-306-r1-restricted-roles.md), [PRD-054](PRD-054-permission-levels.md), [PRD-310](PRD-310-r1-guest-sharing-limits.md), supersedes [PRD-215](PRD-215-guest-boundaries.md) for R1

## Context
External guest rights differ across products. Pricing cannot implicitly elevate access.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
During beta a permitted sharer may set a Guest's scoped item permission without commercial seat or Guest limits. Role restrictions still prevent directory access and invitations.

## Consequences
A beta invitation confers only the chosen level.

## Acceptance criteria
- **Given** a beta Guest with comment rights, **When** they post on a shared task, **Then** the comment is accepted.
- **Given** a beta Guest with view rights, **When** they try to edit, **Then** no edit occurs.
- **Given** a Guest with full item rights, **When** they try inviting another Guest, **Then** the invitation is refused.
