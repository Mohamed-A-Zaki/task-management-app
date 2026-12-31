# PRD-159: Public form submissions must pass abuse checks

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-038](../features/FEAT-038-forms.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md)

## Context
Public links are reusable. Automated submissions can overwhelm a List.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-038-forms.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310233090711-Intro-to-Forms-and-Form-view) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Require CAPTCHA and enforce submission rate limits on both public and embedded forms before task creation.

## Consequences
A failed check contributes no new task.

## Acceptance criteria
- **Given** a valid response within limits, **When** the challenge succeeds, **Then** the response can proceed.
- **Given** the rate allowance is exhausted, **When** another response arrives, **Then** no task is created.
- **Given** an invalid CAPTCHA, **When** an embedded response arrives, **Then** submission fails.
