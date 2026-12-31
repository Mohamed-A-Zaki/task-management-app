# PRD-302: Enterprise audit is readable by current Owners and Admins

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-062](../features/FEAT-062-governance.md)
- **Related:** [PRD-307](PRD-307-r1-private-administration.md), [PRD-138](PRD-138-basic-audit.md), [PRD-202](PRD-202-custom-authority.md), [PRD-343](PRD-343-r1-event-retention.md), supersedes [PRD-203](PRD-203-privileged-audit.md), [PRD-352](PRD-352-r5-exceptional-administration-is-audited-within-the-same-retention.md)

## Context
The Workspace matrix names both roles. Optional delegation alone would exclude legitimate administrators. This decision supersedes [PRD-203](PRD-203-privileged-audit.md).

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/25324213764119-Audit-Logs-feature-availability-and-limits). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
On Enterprise both current Owners and Admins can filter and export privileged events by actor, target, action, time and outcome within the administrative retention window. Record succeeded and denied role, access, SSO, provisioning, support, publication, export, billing, agent authority and exceptional private operations. Require the exceptional setting before unshared private management. Redact content and credentials. Log audit exports and recheck the requester at delivery. Other plans retain only basic history.

## Consequences
Audit authority neither grants private content nor permits record editing.

## Acceptance criteria
- **Given** an Admin filters a denied role change, **When** the event opens, **Then** actor, time, target and outcome appear without private content.
- **Given** the exceptional setting is disabled, **When** private administration is attempted, **Then** the denial is recorded.
- **Given** an Admin is demoted before export delivery, **When** they open the file, **Then** no audit data is returned.
