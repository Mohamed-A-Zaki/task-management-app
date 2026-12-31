# PRD-297: Generated images require explicit publication

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-059](../features/FEAT-059-ai-productivity.md)
- **Related:** [PRD-116](PRD-116-attachment-size.md), [PRD-117](PRD-117-attachment-scan.md), [PRD-194](PRD-194-assistant-access.md), [PRD-195](PRD-195-credit-pool.md)

## Context
Prompt context may contain private work. Output has its own release step.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/44786325764247-Use-Creative-Studio). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Generate a private image preview from authorized inputs only. Require explicit confirmation of the destination and audience before attaching. Apply current plan storage, attachment checks and access limits. Do not produce video or publish automatically.

## Consequences
A failed attachment does not trigger another generation.

## Acceptance criteria
- **Given** a permitted prompt completes, **When** the author opens the preview, **Then** it remains private.
- **Given** the same image is attached again after a failed save, **When** storage is rechecked, **Then** no generation charge is repeated.
- **Given** the destination is unauthorized, **When** sharing is attempted, **Then** no image is delivered there.
