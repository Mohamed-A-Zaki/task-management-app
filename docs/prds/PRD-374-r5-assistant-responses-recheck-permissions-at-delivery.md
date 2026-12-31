# PRD-374: Assistant responses recheck permissions at delivery

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R5
- **Feature:** [FEAT-058](../features/FEAT-058-assistant-and-credits.md)
- **Related:** [PRD-329](PRD-329-r1-access-recheck.md), [PRD-194](PRD-194-assistant-access.md), supersedes [PRD-213](PRD-213-access-recheck.md) for R5

## Context
A saved result can outlive a grant. Partial filters can disclose private counts.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Recheck current access before returning generated text, citations or totals. Withhold results derived from revoked material.

## Consequences
A stale summary cannot stand in for live access.

## Acceptance criteria
- **Given** a permitted source remains readable, **When** the answer completes, **Then** its citation can appear.
- **Given** one source is revoked, **When** the draft completes, **Then** its contribution is withheld.
- **Given** no sources remain readable, **When** delivery is attempted, **Then** no protected response appears.
