# PRD-236: Every released feature must pass the shared usability checks

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-019](../features/FEAT-019-list-and-filters.md)
- **Related:** [PRD-023](PRD-023-interface-language.md), [PRD-024](PRD-024-appearance-mode.md), [PRD-321](PRD-321-r1-workspace-search.md)

## Context
People use different languages, assistive tools and screen sizes. Empty and failed states are part of the product.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://www.w3.org/TR/WCAG21/). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Apply to every release and role. Verify Arabic RTL and English LTR, light and dark appearance, phone at 320 CSS pixels and desktop at 1280, keyboard access, logical focus, accessible names, contrast, error announcements and all applicable WCAG 2.1 AA criteria. Distinguish loading, empty, permission loss and retryable errors. Record outcomes without private content. Require permission tests, automated checks and manual assistive-technology review before release.

## Consequences
A working desktop happy path is insufficient.

## Acceptance criteria
- **Given** an Arabic keyboard user, **When** a dialog opens and closes, **Then** focus stays logical and returns to its trigger.
- **Given** an empty result at phone width, **When** a screen reader announces it, **Then** it differs from loading or failure.
- **Given** access disappears during retry, **When** the page refreshes, **Then** no prior content or sensitive log entry remains.
