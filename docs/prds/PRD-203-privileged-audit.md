# PRD-203: Enterprise audit records privileged changes and exceptional private administration

- **Status:** Superseded by [PRD-302](PRD-302-enterprise-audit.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-062](../features/FEAT-062-governance.md)
- **Related:** [PRD-058](PRD-058-private-administration.md), [PRD-138](PRD-138-basic-audit.md), [PRD-202](PRD-202-custom-authority.md)

## Context
An organization must review the exercise of elevated authority. Private content should not become public through that review.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-062-governance.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/25324213764119-Audit-Logs-feature-availability-and-limits) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Enterprise Audit Logs record actor, action, target, time and outcome for privileged operations including role changes and exceptional private management. The Owner can review logs and delegate audit visibility to authorized administrators. The exceptional management setting must be enabled before private administration.

## Consequences
Auditing an action does not create a general share of the target.

## Acceptance criteria
- **Given** exceptional management enabled, **When** an Admin manages an unshared private item, **Then** the action is recorded with its target and outcome.
- **Given** an authorized reviewer, **When** a custom role changes, **Then** the reviewer can identify the actor and time.
- **Given** an administrator without audit visibility, **When** they request the logs, **Then** the records are withheld.
