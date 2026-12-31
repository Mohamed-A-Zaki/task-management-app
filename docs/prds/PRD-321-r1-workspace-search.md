# PRD-321: Global search covers readable tasks and comments

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-026](../features/FEAT-026-global-search.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), supersedes [PRD-133](PRD-133-workspace-search.md) for R1

## Context
Work can be written in Arabic or English. Users need one place to find it.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Ctrl+K opens the keyboard-accessible command palette. Search Arabic and English tasks and comments including permitted archived tasks. Exclude inaccessible results, excerpts and counts.

## Consequences
An archived result remains searchable only while the reader retains access.

## Acceptance criteria
- **Given** an Arabic comment, **When** its reader searches matching Arabic text, **Then** the comment is discoverable.
- **Given** an archived task, **When** a reader searches its title, **Then** it can still be found.
- **Given** access was revoked, **When** a former reader repeats a search, **Then** no result or snippet reveals the item.
