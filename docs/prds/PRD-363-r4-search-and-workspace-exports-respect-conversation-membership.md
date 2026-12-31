# PRD-363: Search and Workspace exports respect conversation membership

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R4
- **Feature:** [FEAT-050](../features/FEAT-050-messaging.md)
- **Related:** [PRD-321](PRD-321-r1-workspace-search.md), [PRD-342](PRD-342-r1-export-contract.md), [PRD-274](PRD-274-conversation-access.md), supersedes [PRD-133](PRD-133-workspace-search.md), [PRD-245](PRD-245-export-contract.md) for R4

## Context
Work can be written in Arabic or English. Users need one place to find it.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Include readable messages in global Arabic and English search and authorized Workspace exports. Apply participant and channel boundaries again at delivery.

## Consequences
Export authority cannot substitute for conversation membership.

## Acceptance criteria
- **Given** an eligible reader searches a thread, **When** a message matches, **Then** the message appears.
- **Given** an export includes public and private channels, **When** only one is readable, **Then** only that channel contributes.
- **Given** membership ends during export, **When** delivery runs, **Then** the lost conversation is absent.
