# PRD-261: Form retries cannot create a second task

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-038](../features/FEAT-038-forms.md)
- **Related:** [PRD-158](PRD-158-form-submission.md), [PRD-159](PRD-159-form-abuse.md), [PRD-333](PRD-333-r1-creation-validation.md), [PRD-375](PRD-375-r2-destination-fields-apply-after-defaults-and-mapping.md)

## Context
A conditional form can hide a required destination field. A delayed response may prompt a retry.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6310233090711-Intro-to-Forms-and-Form-view). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Require a valid CAPTCHA and allow at most ten fresh attempts per form and submitting source per rolling minute across embeds and public links. Recheck mapping and requirements on submit. Hidden mandatory fields need a valid preset or alternate branch. Stop submissions when required mapping breaks and alert managers. A retry of the same accepted submission returns its receipt without another task or exposing destination data.

## Consequences
Changing destination fields cannot silently discard answers.

## Acceptance criteria
- **Given** an accepted response times out, **When** the identical submission is retried, **Then** the receipt is reused and task count stays one.
- **Given** ten requests remain inside the last minute, **When** an eleventh fresh attempt arrives, **Then** it is limited until the oldest leaves.
- **Given** a required mapped field is deleted, **When** the public form submits, **Then** no task is created and the manager sees a mapping failure.
