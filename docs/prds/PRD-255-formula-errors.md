# PRD-255: Derived fields distinguish empty results from calculation errors

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-032](../features/FEAT-032-calculated-fields.md)
- **Related:** [PRD-144](PRD-144-field-scope.md), [PRD-146](PRD-146-field-lifecycle.md), [PRD-147](PRD-147-formula-validation.md), [PRD-148](PRD-148-relationship-rollups.md)

## Context
Missing inputs differ from zero. Hidden data must not influence a visible computation.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/20619033051031-Use-mathematical-functions-in-Formulas). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Use typed operands without implicit date or text conversion. Propagate empty through arithmetic and text or date operations unless an IF branch explicitly substitutes a value. Evaluate only the chosen branch. Show a nonnumeric error for invalid arithmetic or a deleted reference. Recompute after restoration. Return unavailable for restricted formulas and omit restricted rows before any rollup, including counts.

## Consequences
A failed calculation never becomes zero or a private side channel.

## Acceptance criteria
- **Given** an empty operand has an explicit IF fallback, **When** the formula runs, **Then** only the fallback is evaluated.
- **Given** a divisor is zero or its field is deleted, **When** the formula refreshes, **Then** an error replaces the result.
- **Given** an unreadable linked row is added, **When** a reader requests the sum, **Then** neither amount nor count changes.
