# PRD-199: MCP connections preserve the connecting user's permissions

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-060](../features/FEAT-060-agents-and-mcp.md)
- **Related:** [PRD-189](PRD-189-developer-authorization.md), [PRD-194](PRD-194-assistant-access.md), [PRD-198](PRD-198-agent-approval.md)

## Context
External assistants need scoped access to work. Connecting an assistant must not expand authority.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-060-agents-and-mcp.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/37045015737111-What-are-Autopilot-Agents) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Allow authorized external assistants to use connected Workspace capabilities through MCP within the user's current permissions. Enforce agent approval rules for changes and stop access on disconnect.

## Consequences
The same private-item boundary applies outside the product.

## Acceptance criteria
- **Given** a connected assistant, **When** the user requests a readable task, **Then** permitted details are returned.
- **Given** an unapproved edit without autopilot, **When** the assistant requests execution, **Then** the change waits for approval.
- **Given** a disconnected assistant, **When** another read is requested, **Then** no data is returned.
