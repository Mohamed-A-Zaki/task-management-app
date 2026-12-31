# PRD-178: Successful actions consume the monthly automation allowance

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-049](../features/FEAT-049-run-history.md)
- **Related:** [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-326](PRD-326-r3-automation-scope.md), [PRD-368](PRD-368-r3-successful-automation-actions-use-monthly-utc-allowances.md)

## Context
A rule may contain several actions. Charging attempts would count retries twice.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-049-run-history.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/30953763592087-View-your-Automations-and-Autopilot-Agents-activity) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Charge one unit per successful action. Failed attempts consume none. Pause further actions when the monthly allowance is exhausted and notify the Admin.

## Consequences
A partially completed run consumes only successful actions.

## Acceptance criteria
- **Given** one successful and one failed action, **When** usage is recorded, **Then** one unit is charged.
- **Given** one unit remains, **When** the next action succeeds, **Then** the balance reaches zero and the Admin is notified.
- **Given** no units remain, **When** another trigger fires, **Then** no further action runs.
