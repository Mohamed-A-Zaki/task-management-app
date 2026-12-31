# PRD-373: Deprovisioning performs ordinary membership cleanup

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R5
- **Feature:** [FEAT-061](../features/FEAT-061-enterprise-identity.md)
- **Related:** [PRD-328](PRD-328-r1-voluntary-departure.md), [PRD-201](PRD-201-scim-membership.md), supersedes [PRD-211](PRD-211-voluntary-departure.md) for R5

## Context
Departure can be voluntary. Outstanding work still needs an owner.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
On corporate deprovisioning apply departure cleanup to grants, invitations and outstanding responsibilities without changing unrelated Workspaces or bypassing ownership protection.

## Consequences
Directory cleanup leaves activity in other Workspaces alone.

## Acceptance criteria
- **Given** a provisioned member departs, **When** cleanup runs, **Then** individual assignments clear.
- **Given** a second Workspace remains active, **When** the user signs in there, **Then** its grants remain.
- **Given** the sole Owner is targeted, **When** deprovisioning runs, **Then** ownership is preserved.
