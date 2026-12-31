# PRD-389: Match shared interface direction to language

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-063](../features/FEAT-063-project-foundation.md)
- **Related:** [PRD-023](PRD-023-interface-language.md)

## Context
Arabic and English users need consistent shared controls. See [foundation requirements, sections 9 and 10](../../ref/TECHNICAL.md).

## Options offered and your choice
The owner chose A for the nine R1 foundation requirements.

| Option | Scope | Recommended | Chosen |
|---|---|---|---|
| A | Approve and record all nine requirements | Yes | Yes |
| B | Revise the list | No | No |
| C | Not decided yet | No | No |

## Decision
Shared interface elements must support Arabic right-to-left and English left-to-right, including validation and error states.

## Consequences
The existing per-user language choice remains independent.

## Acceptance criteria
- **Given** Arabic is selected, **When** shared controls appear, **Then** labels are Arabic and layout runs right to left.
- **Given** The user switches to English, **When** the same controls render, **Then** labels and layout switch to English and left to right.
- **Given** Validation fails in either language, **When** an error appears, **Then** the message uses the selected language and direction.
