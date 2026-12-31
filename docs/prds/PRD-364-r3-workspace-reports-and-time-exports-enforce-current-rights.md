# PRD-364: Workspace reports and time exports enforce current rights

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R3
- **Feature:** [FEAT-047](../features/FEAT-047-dashboards-and-reports.md)
- **Related:** [PRD-329](PRD-329-r1-access-recheck.md), [PRD-342](PRD-342-r1-export-contract.md), [PRD-173](PRD-173-dashboard-visibility.md), supersedes [PRD-213](PRD-213-access-recheck.md), [PRD-245](PRD-245-export-contract.md) for R3

## Context
A saved result can outlive a grant. Partial filters can disclose private counts.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Include permitted time data and reports in Workspace exports. Recheck labels, excerpts and totals for every report and delivery. Regenerate or withhold when the audience changes.

## Consequences
Losing a report grant can change the totals delivered.

## Acceptance criteria
- **Given** an eligible Admin exports readable time, **When** the file is delivered, **Then** permitted entries appear.
- **Given** a private series becomes inaccessible, **When** the chart refreshes, **Then** totals are recalculated.
- **Given** a recipient loses access, **When** a scheduled report is due, **Then** no private preview is sent.
