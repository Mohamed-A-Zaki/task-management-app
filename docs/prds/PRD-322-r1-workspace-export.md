# PRD-322: Workspace exports recheck authority at delivery

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-028](../features/FEAT-028-export-and-audit.md)
- **Related:** [PRD-307](PRD-307-r1-private-administration.md), [PRD-059](PRD-059-hidden-items.md), [PRD-342](PRD-342-r1-export-contract.md), supersedes [PRD-137](PRD-137-workspace-export.md) for R1

## Context
A Workspace may need a portable copy. Export must preserve privacy.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
An authorized Workspace export covers all Workspace data the requester may export. Recheck access before providing the result and exclude private material outside the grant.

## Consequences
A requester can lose download eligibility after requesting the export.

## Acceptance criteria
- **Given** authorized content across Lists, **When** a Workspace export completes, **Then** the permitted Lists are included.
- **Given** export authority revoked, **When** the result is requested, **Then** delivery is denied.
- **Given** a private task outside the grant, **When** the export is assembled, **Then** no restricted title or content is included.
