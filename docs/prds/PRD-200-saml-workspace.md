# PRD-200: Enterprise SAML authenticates access to the configured Workspace

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-061](../features/FEAT-061-enterprise-identity.md)
- **Related:** [PRD-034](PRD-034-workspace-switching.md), [PRD-039](PRD-039-workspace-roles.md), [PRD-323](PRD-323-r2-plan-access.md), [PRD-367](PRD-367-r5-enterprise-services-and-ai-usage-have-distinct-gates.md)

## Context
A user may belong to several organizations. Corporate sign-in must respect each membership separately.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-061-enterprise-identity.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/23249507200791-Custom-SAML-SCIM-configuration-guide-via-Entra-ID) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Enterprise administrators can configure SAML single sign-on for their Workspace. Successful authentication gives the matched active member their existing Workspace permissions. Invalid sign-in cannot grant entry.

## Consequences
A successful sign-in for one organization cannot create rights in another.

## Acceptance criteria
- **Given** a matched active member, **When** corporate authentication succeeds, **Then** the member enters with their existing role.
- **Given** another Workspace, **When** the user switches context, **Then** that Workspace's rules apply.
- **Given** invalid authentication, **When** a session is requested, **Then** no access is granted.
