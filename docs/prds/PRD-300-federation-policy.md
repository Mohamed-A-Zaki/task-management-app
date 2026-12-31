# PRD-300: Corporate sign-in is enforced at the Workspace boundary

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-061](../features/FEAT-061-enterprise-identity.md)
- **Related:** [PRD-014](PRD-014-sign-in-completion.md), [PRD-034](PRD-034-workspace-switching.md), [PRD-036](PRD-036-owner-departure.md), [PRD-200](PRD-200-saml-workspace.md), [PRD-201](PRD-201-scim-membership.md), [PRD-206](PRD-206-session-policy.md)

## Context
An account may belong to organizations with different policies. A broken provider must not silently disable protections.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/23249507200791-Custom-SAML-SCIM-configuration-guide-via-Entra-ID). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Enterprise Owners and Admins may test and enable optional or enforced SAML or OIDC for a Workspace. Require successful test and a verified Owner recovery route before enforcement. Enforced access including switching requires valid corporate authentication, active matched membership and any configured account second factor. Conflicting identities require independent review without automatic merging. Verified Owner recovery permits audited provider repair only, followed by fresh sign-in. SCIM removal revokes Workspace sessions and grants immediately without ending unrelated memberships or removing the sole Owner.

## Consequences
A provider outage grants no ordinary access through recovery.

## Acceptance criteria
- **Given** a protected member enters an enforced Workspace, **When** corporate authentication succeeds, **Then** the second factor must also pass.
- **Given** a provisioned account is removed mid-session, **When** it switches Workspaces, **Then** only unaffected memberships remain available.
- **Given** two identities claim one membership, **When** a login is attempted, **Then** access waits for verified resolution.
