# PRD-012: All users can opt into authenticator protection

- **Status:** Superseded by [PRD-305](PRD-305-r1-authenticator-access.md)
- **Release successors:** R1 [PRD-305](PRD-305-r1-authenticator-access.md), R2 [PRD-349](PRD-349-r2-authenticator-eligibility-survives-tier-changes.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-001](PRD-001-one-account-per-email.md), [PRD-013](PRD-013-authenticator-enrollment.md), [PRD-014](PRD-014-sign-in-completion.md)

## Context
Membership roles can vary across workspaces. Users need consistent personal protection.

## Options offered and your choice
The user adopted the documented [ClickUp authenticator behavior](https://help.clickup.com/hc/en-us/articles/6327741965591-Activate-and-manage-two-factor-authentication) and approved this rule in the summary.

## Decision
Authenticator-based two-factor authentication (2FA) is optional for every account on every plan, including guests. It applies across the account's workspaces.

## Consequences
Workspace-wide enforcement is separate from personal enrollment.

## Acceptance criteria
- **Given** a free guest, **When** they open security settings, **Then** authenticator enrollment is available.
- **Given** a member in two workspaces, **When** they enable protection in one, **Then** both use the same protection.
- **Given** an unenrolled user, **When** they decline setup, **Then** personal enrollment remains off.
