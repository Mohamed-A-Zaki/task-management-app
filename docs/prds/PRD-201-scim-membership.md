# PRD-201: SCIM lifecycle changes apply to the connected Workspace only

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-061](../features/FEAT-061-enterprise-identity.md)
- **Related:** [PRD-036](PRD-036-owner-departure.md), [PRD-046](PRD-046-membership-removal.md), [PRD-200](PRD-200-saml-workspace.md)

## Context
Organizations maintain employee access centrally. Offboarding must preserve work history.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-061-enterprise-identity.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/23249507200791-Custom-SAML-SCIM-configuration-guide-via-Entra-ID) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Enterprise SCIM provisioning creates or updates matching memberships and deprovisions departing members under existing removal and ownership rules. Repeated provisioning of the same identity does not duplicate membership.

## Consequences
Deprovisioning does not delete the person's account elsewhere.

## Acceptance criteria
- **Given** an eligible new identity, **When** provisioning runs twice, **Then** one membership exists.
- **Given** an ordinary member, **When** deprovisioning completes, **Then** access ends and authorship remains.
- **Given** the sole Owner, **When** deprovisioning is attempted before transfer, **Then** the Workspace retains its Owner.
