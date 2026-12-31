# PRD-355: All Space activation paths share the commercial cap

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-311](PRD-311-r1-space-creation.md), [PRD-312](PRD-312-r1-location-copies.md), [PRD-313](PRD-313-r1-location-archive.md), [PRD-314](PRD-314-r1-trash-restoration-rights.md), [PRD-315](PRD-315-r1-restoration-destination.md), [PRD-316](PRD-316-r1-quick-undo.md), [PRD-073](PRD-073-active-space-limit.md), [PRD-216](PRD-216-space-capacity.md), supersedes [PRD-067](PRD-067-space-creation.md), [PRD-076](PRD-076-location-copies.md), [PRD-077](PRD-077-location-archive.md), [PRD-079](PRD-079-trash-restoration-rights.md), [PRD-080](PRD-080-restoration-destination.md), [PRD-081](PRD-081-quick-undo.md) for R2

## Context
Teams organize their work in Spaces within a workspace. Creation authority depends on the current membership.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Apply the active Space limit to creation, active copies, unarchiving, recovery and undo at completion. Retain prior state when blocked. An archived Space consumes no active slot.

## Consequences
A blocked recovery leaves the original Trash entry intact within retention.

## Acceptance criteria
- **Given** a Free Workspace has four active Spaces, **When** one is restored, **Then** five are active.
- **Given** five are active, **When** another active copy is requested, **Then** the count stays five.
- **Given** all slots are full, **When** an authorized reversal would activate another Space, **Then** the undo is blocked.
