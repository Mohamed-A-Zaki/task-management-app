# PRD-299: Agent authority is bound to the actor and exact approved step

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-060](../features/FEAT-060-agents-and-mcp.md)
- **Related:** [PRD-189](PRD-189-developer-authorization.md), [PRD-198](PRD-198-agent-approval.md), [PRD-199](PRD-199-external-assistants.md), [PRD-329](PRD-329-r1-access-recheck.md), [PRD-374](PRD-374-r5-assistant-responses-recheck-permissions-at-delivery.md)

## Context
An unattended run can outlive permissions. A broad earlier approval cannot cover changed parameters.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/37045015737111-What-are-Autopilot-Agents). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Interactive agents and MCP assistants use the initiating user's current rights. Background agents use a named active sponsoring member within configured scope. Bind approval to actor, Workspace, targets, operation, parameters and maximum spend for one run. Expire unused approvals after 24 hours or on any change. Recheck before each step. Revoking autopilot immediately stops unapproved future changes. Record successful steps and resume only unfinished authorized ones.

## Consequences
A partial failure never silently reverses or repeats successful work.

## Acceptance criteria
- **Given** an approved two-step run fails on step two, **When** an authorized retry runs, **Then** only the second step can execute.
- **Given** a target changes or 24 hours elapse, **When** the next step is reached, **Then** fresh approval is required.
- **Given** the sponsor leaves or autopilot is revoked, **When** a pending unapproved change is due, **Then** execution stops.
