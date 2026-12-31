# PRD-158: Each accepted form submission creates one populated task

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-038](../features/FEAT-038-forms.md)
- **Related:** [PRD-333](PRD-333-r1-creation-validation.md), [PRD-375](PRD-375-r2-destination-fields-apply-after-defaults-and-mapping.md)

## Context
A public form collects structured requests. Respondents do not need access to the receiving List.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-038-forms.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310233090711-Intro-to-Forms-and-Form-view) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
A branded form can be shared by public link or embedded. Conditional questions determine applicable answers. Map accepted answers to task properties and Custom Fields in the destination List, creating one task per accepted submission.

## Consequences
The public form does not expose destination tasks.

## Acceptance criteria
- **Given** a valid response, **When** the form is submitted, **Then** one task receives mapped answers.
- **Given** a branch hides a question, **When** the respondent submits, **Then** the hidden question does not block submission.
- **Given** invalid required input, **When** the respondent submits, **Then** no task is created.
