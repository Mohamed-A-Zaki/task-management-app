# PRD-176: Automation acts only within its authorized location

- **Status:** Superseded by [PRD-326](PRD-326-r3-automation-scope.md)
- **Release successors:** R3 [PRD-326](PRD-326-r3-automation-scope.md), R4 [PRD-371](PRD-371-r4-webhook-connections-obey-trigger-and-action-scope.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-048](../features/FEAT-048-automation-rules.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-143](PRD-143-usage-allowances.md)

## Context
Automated work needs a recognizable actor. Rule authors may have broader access than the rule.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-048-automation-rules.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/23477062949911-Automations-feature-availability-and-limits) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Use the Automation identity within the rule location only. Supported actions change fields, assign work, create tasks or subtasks, move tasks, apply templates, notify, send email or invoke permitted webhooks.

## Consequences
The rule cannot borrow its author's wider privileges.

## Acceptance criteria
- **Given** a permitted child List, **When** a rule creates a task, **Then** the actor is Automation.
- **Given** a destination outside scope, **When** a move runs, **Then** the task stays in place.
- **Given** a disabled webhook entitlement, **When** the rule requests a webhook, **Then** no webhook is sent.
