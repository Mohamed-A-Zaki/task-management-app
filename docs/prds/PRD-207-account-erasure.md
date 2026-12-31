# PRD-207: Account deletion anonymizes work across memberships

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-001](PRD-001-one-account-per-email.md), [PRD-021](PRD-021-full-name.md), [PRD-033](PRD-033-workspace-owner.md), [PRD-036](PRD-036-owner-departure.md), [PRD-038](PRD-038-workspace-recovery.md), [PRD-046](PRD-046-membership-removal.md)

## Context
A person can leave one organization but keep an account. Global deletion has a different effect.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/7571260692759-Delete-your-account). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Require fresh authentication, second factor when enabled and explicit confirmation. Block while any ownership or recoverable Workspace ownership remains. Transfer ownership or resolve recovery first. Revoke sessions, grants and personal credentials, end memberships, clear assignments and replace personal attribution with the localized Deleted user label. Keep audit events under a non-identifying historical actor. Re-registration creates a separate identity.

## Consequences
Unrelated collaborators keep their work without a reusable identity link.

## Acceptance criteria
- **Given** an author in two Workspaces, **When** deletion completes, **Then** both show Deleted user and old sessions fail.
- **Given** a sole Owner with a pending Workspace deletion, **When** erasure is requested, **Then** erasure waits for ownership resolution.
- **Given** a deleted address, **When** a new account verifies it, **Then** no old membership or attribution returns.
