# PRD-305: Authenticator enrollment is optional across the account

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-001](PRD-001-one-account-per-email.md), [PRD-013](PRD-013-authenticator-enrollment.md), [PRD-014](PRD-014-sign-in-completion.md), supersedes [PRD-012](PRD-012-authenticator-access.md) for R1

## Context
Membership roles can vary across workspaces. Users need consistent personal protection.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Authenticator protection is optional for every user including Guests. Enrollment applies to all memberships.

## Consequences
Enrollment follows the account when the user switches Workspaces.

## Acceptance criteria
- **Given** a beta Guest, **When** they open security settings, **Then** authenticator enrollment is available.
- **Given** a member in two workspaces, **When** they enable protection in one, **Then** both use the same protection.
- **Given** an unenrolled user, **When** they decline setup, **Then** personal enrollment remains off.
