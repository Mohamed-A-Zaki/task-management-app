# PRD-273: Retry and quota recovery preserve one outcome per action

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-049](../features/FEAT-049-run-history.md)
- **Related:** [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-177](PRD-177-automation-history.md), [PRD-178](PRD-178-action-metering.md), [PRD-326](PRD-326-r3-automation-scope.md), [PRD-368](PRD-368-r3-successful-automation-actions-use-monthly-utc-allowances.md)

## Context
Remote delivery can succeed before acknowledgment. The last available unit can be contested.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/30953763592087-View-your-Automations-and-Autopilot-Agents-activity). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Reserve one remaining unit before attempting an action. Commit the charge once on confirmed success and release it on confirmed failure. Reuse the same action identity on safe retries. If external success is ambiguous stop for reconciliation instead of replaying an unsafe action. On reset resume eligible paused work in original order after revalidation. Keep redacted history visible only to authorized location managers until exactly 30 days after the run starts.

## Consequences
A reader cannot inspect private payloads through execution history.

## Acceptance criteria
- **Given** two actions compete for one unit, **When** one commits, **Then** the other pauses and resumes only with capacity.
- **Given** a run reaches 30 days, **When** a manager opens its history, **Then** it is outside retention.
- **Given** a remote response is lost, **When** the action cannot be safely retried, **Then** the run awaits verification without duplicate delivery.
