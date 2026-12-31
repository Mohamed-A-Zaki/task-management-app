# PRD-327: Guest invitations require eligible roles and full item rights

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-306](PRD-306-r1-restricted-roles.md), [PRD-041](PRD-041-membership-administration.md), [PRD-042](PRD-042-invitation-scope.md), [PRD-044](PRD-044-invitation-lifetime.md), [PRD-045](PRD-045-invitation-acceptance.md), [PRD-054](PRD-054-permission-levels.md), [PRD-310](PRD-310-r1-guest-sharing-limits.md), [PRD-066](PRD-066-external-sharing.md), supersedes [PRD-210](PRD-210-scoped-invitations.md) for R1

## Context
General invitations and item sharing differ. The current Workspace role matrix overrides the older Limited Member exception.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Owners, Admins and Members with full rights on a Guest-eligible target may invite Guests. Limited Members and Guests cannot invite even with full rights. Recheck sender role, rights, target and recipient at acceptance and resend. Cancel lapsed authority.

## Consequences
Demotion can invalidate an invitation before redemption.

## Acceptance criteria
- **Given** a Member with full List access, **When** they invite a Guest, **Then** only that List is shared on valid acceptance.
- **Given** a Limited Member with full access, **When** they try the same action, **Then** no invitation is sent.
- **Given** a sender is demoted before acceptance, **When** the recipient follows the link, **Then** no membership or grant is created.
