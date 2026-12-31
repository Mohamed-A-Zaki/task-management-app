# PRD-202: Enterprise custom roles extend Member or Limited Member permissions

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-062](../features/FEAT-062-governance.md)
- **Related:** [PRD-033](PRD-033-workspace-owner.md), [PRD-039](PRD-039-workspace-roles.md), [PRD-307](PRD-307-r1-private-administration.md), [PRD-323](PRD-323-r2-plan-access.md), [PRD-352](PRD-352-r5-exceptional-administration-is-audited-within-the-same-retention.md), [PRD-367](PRD-367-r5-enterprise-services-and-ai-usage-have-distinct-gates.md)

## Context
Organizations need narrower delegation than full administration. Ownership remains a distinct responsibility.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-062-governance.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/25324213764119-Audit-Logs-feature-availability-and-limits) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
On Enterprise, authorized administrators configure a custom role from a Member or Limited Member base using available permission choices. Apply the resulting permissions only in that Workspace and preserve Owner-only operations and private-item boundaries.

## Consequences
A role label alone cannot confer exceptional private access.

## Acceptance criteria
- **Given** a delegated permission, **When** a role holder performs the allowed operation, **Then** it succeeds within scope.
- **Given** a Limited Member base, **When** no additional sharing occurs, **Then** unshared content stays hidden.
- **Given** a custom role holder, **When** they request Owner-only deletion, **Then** the request is denied.
