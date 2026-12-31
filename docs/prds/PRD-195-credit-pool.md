# PRD-195: AI usage spends a shared monthly Workspace balance

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-058](../features/FEAT-058-assistant-and-credits.md)
- **Related:** [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-370](PRD-370-r5-ai-capacity-follows-active-eligible-seats-and-utc.md)

## Context
Teams share credits across users. Individual activity affects the balance available to others.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-058-assistant-and-credits.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/32907048863895-Deep-Search-with-ClickUp-Brain) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Each AI use consumes credits from the Workspace pool according to the applicable allowance. Do not start a use the remaining pool cannot cover. Each month replaces the remaining pool with the new allocation without rollover.

## Consequences
A user's activity cannot spend another Workspace's credits.

## Acceptance criteria
- **Given** two users in one Workspace, **When** one consumes credits, **Then** both see the same reduced balance.
- **Given** unused credits at month end, **When** the next allocation arrives, **Then** only the new allocation remains.
- **Given** a zero balance, **When** generation is requested, **Then** no paid use begins.
