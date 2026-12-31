# PRD-332: In-flight use prevents deactivation of the affected Space tool

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-011](../features/FEAT-011-space-preferences.md)
- **Related:** [PRD-082](PRD-082-clickapp-administration.md), [PRD-317](PRD-317-r1-space-tools.md), [PRD-318](PRD-318-r1-tool-deactivation.md), supersedes [PRD-218](PRD-218-space-switches.md) for R1

## Context
Tool data can persist after a feature is disabled. Live operations require protection.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
An edit, move or allocation still in progress blocks deactivation of its tool. Saved priorities, tags and estimates stay inactive until reactivation and a fresh access check.

## Consequences
Stored values alone do not prevent deactivation.

## Acceptance criteria
- **Given** a priority change is running, **When** a manager disables priorities, **Then** the change is allowed to finish first.
- **Given** stored estimates only, **When** estimates are disabled, **Then** existing values are preserved.
- **Given** a reader loses access, **When** the tool is reactivated, **Then** old values stay hidden from that reader.
