# PRD-262: Templates exclude private history and revalidate stale values

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-039](../features/FEAT-039-template-library.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-160](PRD-160-template-library.md), [PRD-333](PRD-333-r1-creation-validation.md), [PRD-375](PRD-375-r2-destination-fields-apply-after-defaults-and-mapping.md)

## Context
Templates can cross project boundaries. Source work can change after a template is saved.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6326080034199-Find-a-template). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Full source managers can create, update, share and retire templates. Copy selected structure, editable defaults and cleared steps only. Exclude comments, credentials, direct grants, private references and attachment links. On application preview missing fields and stale recipients. Omit unauthorized optional assignees and block unresolved mandatory values. Retiring a template stops future reuse without changing prior instances.

## Consequences
Template visibility never extends source access.

## Acceptance criteria
- **Given** a shared template has a departed optional owner, **When** it is applied, **Then** the owner is omitted with a warning.
- **Given** a manager retires it, **When** an old instance opens, **Then** the instance remains unchanged.
- **Given** a private file was attached at source, **When** a recipient inspects the template, **Then** no file URL is visible.
