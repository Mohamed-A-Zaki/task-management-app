# PRD-358: Time Tracking cannot stop a running timer through deactivation

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R3
- **Feature:** [FEAT-043](../features/FEAT-043-time-tracking.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-318](PRD-318-r1-tool-deactivation.md), [PRD-332](PRD-332-r1-space-switches.md), [PRD-166](PRD-166-time-entry.md), supersedes [PRD-083](PRD-083-space-tools.md), [PRD-085](PRD-085-tool-deactivation.md), [PRD-218](PRD-218-space-switches.md) for R3

## Context
Different teams use different planning methods. One Space may need time tracking while another does not.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Enable Time Tracking per eligible Space. Running timers block disabling. Preserve saved entries when idle and recheck rights on reactivation.

## Consequences
A tool switch cannot end a live timer on the user's behalf.

## Acceptance criteria
- **Given** a timer runs, **When** the manager disables tracking, **Then** the timer continues.
- **Given** the last timer stops, **When** the manager retries, **Then** tracking is disabled.
- **Given** a former reader returns after reactivation, **When** they open time entries, **Then** restricted time stays hidden.
