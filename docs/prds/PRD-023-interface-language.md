# PRD-023: Each user chooses Arabic or English independently

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-024](PRD-024-appearance-mode.md), [PRD-029](PRD-029-date-format.md)

## Context
Teams may work in different languages. Interface direction must match the selected language.

## Options offered and your choice
The language and due-date rules come from the [business description](../../ref/BUSINESS.md). The device locale selects Arabic or falls back to English. Assumed default, confirmed by the user in the summary.

## Decision
Arabic uses right-to-left layout and English uses left-to-right layout. Without a saved choice the initial language is Arabic for an Arabic device locale and English otherwise.

## Consequences
Changing one account's language does not change another user's interface.

## Acceptance criteria
- **Given** a new user with an Arabic device locale, **When** the interface opens, **Then** Arabic appears right to left.
- **Given** a new user with an unsupported locale, **When** the interface opens, **Then** English appears left to right.
- **Given** two colleagues using English, **When** one selects Arabic, **Then** only that user switches to right-to-left Arabic.
- **Given** a saved English choice on an Arabic device, **When** the user returns, **Then** English still appears left to right.
