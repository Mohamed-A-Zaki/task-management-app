# PRD-371: Webhook connections obey trigger and action scope

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R4
- **Feature:** [FEAT-056](../features/FEAT-056-developer-access.md)
- **Related:** [PRD-325](PRD-325-r3-automation-trigger.md), [PRD-326](PRD-326-r3-automation-scope.md), [PRD-190](PRD-190-webhook-delivery.md), supersedes [PRD-175](PRD-175-automation-trigger.md), [PRD-176](PRD-176-automation-scope.md) for R4

## Context
Teams repeat routine work. Different locations need different rules.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Incoming webhook events may trigger configured rules. Outgoing webhook actions require an authorized connection and entitlement. Check conditions before acting and keep Automation within its location.

## Consequences
Restricted connections cannot widen an automation's location.

## Acceptance criteria
- **Given** a permitted incoming event matches, **When** all conditions pass, **Then** the rule runs.
- **Given** an event fails a condition, **When** the trigger fires, **Then** no action runs.
- **Given** a disabled connection is selected, **When** an outbound action runs, **Then** no webhook is sent.
