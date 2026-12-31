# PRD-177: Automation attempts remain reviewable for 30 days

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-049](../features/FEAT-049-run-history.md)
- **Related:** [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-325](PRD-325-r3-automation-trigger.md), [PRD-368](PRD-368-r3-successful-automation-actions-use-monthly-utc-allowances.md)

## Context
Failures may be temporary. Operators need to distinguish retries from separate runs.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-049-run-history.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/30953763592087-View-your-Automations-and-Autopilot-Agents-activity) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Keep run outcomes and retry history for 30 days. Retry a temporary failure at most three times after the initial attempt. Permanent failures do not retry. Stop chains before a sixth successive automation level.

## Consequences
A temporary failure permits at most four attempts including the initial one.

## Acceptance criteria
- **Given** a transient failure, **When** the first retry succeeds, **Then** the run records success after two attempts.
- **Given** persistent temporary failure, **When** three retries fail, **Then** the run stops with four recorded attempts.
- **Given** a chain at depth five, **When** another rule would fire, **Then** the sixth level is blocked.
