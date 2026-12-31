# PRD-357: Placement settings retain secondary List data

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-035](../features/FEAT-035-multiple-lists.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-332](PRD-332-r1-space-switches.md), [PRD-258](PRD-258-placement-rights.md), supersedes [PRD-083](PRD-083-space-tools.md), [PRD-218](PRD-218-space-switches.md) for R2

## Context
Different teams use different planning methods. One Space may need time tracking while another does not.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Control Multiple Lists independently per eligible Space. In-flight placements block disabling. Retain saved placements while disabled and revalidate access before displaying them again.

## Consequences
Reactivation cannot restore a revoked audience.

## Acceptance criteria
- **Given** only saved placements remain, **When** the tool is turned off, **Then** placements are dormant.
- **Given** a placement is being added, **When** a manager disables the tool, **Then** the change waits.
- **Given** a grant was lost, **When** placements reactivate, **Then** restricted entries stay hidden.
