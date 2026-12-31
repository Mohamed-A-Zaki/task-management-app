# TDR-060: Run Playwright journeys in Arabic and English

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-014](../prds/PRD-014-sign-in-completion.md), [PRD-236](../prds/PRD-236-inclusive-use.md)

## Context
The same sign-in journey must work in both reading directions. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 63](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Playwright for core browser journeys in both locales. Retain manual checks from the [accessibility baseline](TDR-033-wcag-aa.md). Follow the [version policy](README.md#version-policy).

## Options considered
### A. Run Playwright journeys in Arabic and English (chosen)
- Pros: Browser tests cover actual navigation and focus.
- Cons: Two locales increase fixture maintenance.

### B. Alternative
- Why not: Component tests isolate interactions but miss redirects and cookies.

## Consequences
Two locales increase fixture maintenance. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Exercise registration, pending access, validation errors, callback cancellation and sign-out in both directions with independent browser contexts.

## Revisit when
Browser coverage or language support changes.
