# PRD-198: Agent changes require approval unless that agent has autopilot

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-060](../features/FEAT-060-agents-and-mcp.md)
- **Related:** [PRD-194](PRD-194-assistant-access.md), [PRD-195](PRD-195-credit-pool.md)

## Context
A multi-step plan can combine reading and writing. One agent's autonomy must not transfer to another.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-060-agents-and-mcp.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/37045015737111-What-are-Autopilot-Agents) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Require approval covering each proposed modification before execution unless an Admin enabled autopilot for that specific agent. Recheck underlying permissions when acting. A refusal prevents the declined change.

## Consequences
Autopilot removes only the confirmation step for the selected agent.

## Acceptance criteria
- **Given** a proposed two-step change, **When** only the first step is approved, **Then** only the first may run.
- **Given** autopilot for one agent, **When** a different agent proposes an edit, **Then** approval is still required.
- **Given** an agent loses write access, **When** an approved change runs, **Then** no unauthorized write occurs.
