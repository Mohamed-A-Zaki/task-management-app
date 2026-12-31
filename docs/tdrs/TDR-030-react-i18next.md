# TDR-030: Bind i18next to React with react-i18next

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-023](../prds/PRD-023-interface-language.md), [PRD-236](../prds/PRD-236-inclusive-use.md)

## Context
Users must be able to read form labels and errors in either supported language. This decision applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline comes from [technical decision 24](../../ref/TECHNICAL.md).

## Options offered and your choice
**Question:** How should i18next connect to React components?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | react-i18next with useTranslation | Yes | Yes |
| B | Direct i18next integration with manual React subscriptions | |  |
| C | Not decided yet | | |

**Outcome:** Approved, option A.

## Decision
Use i18next with react-i18next and `useTranslation`. Keep shared setup in `src/shared/i18n/` and format dates and numbers with Intl. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Bind i18next to React with react-i18next (chosen)
- Pros: Subscribed components react to language changes.
- Cons: Missing keys and stale translated errors need dedicated checks.

### B. Alternative
- Why not: Direct i18next calls reduce dependencies but require manual React subscriptions.

## Consequences
Translate visible text and accessible names at render time. Synchronize document language and [direction](TDR-031-logical-layout.md).

## Verification
Switch languages while an invalid field is visible and verify labels, errors, accessible names and document language update without losing input.

## Revisit when
Language changes leave stale strings or missing translations.
