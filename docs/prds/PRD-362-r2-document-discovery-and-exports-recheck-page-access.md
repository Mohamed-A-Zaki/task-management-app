# PRD-362: Document discovery and exports recheck page access

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-036](../features/FEAT-036-collaborative-docs.md)
- **Related:** [PRD-321](PRD-321-r1-workspace-search.md), [PRD-322](PRD-322-r1-workspace-export.md), [PRD-342](PRD-342-r1-export-contract.md), [PRD-154](PRD-154-doc-editing.md), supersedes [PRD-133](PRD-133-workspace-search.md), [PRD-137](PRD-137-workspace-export.md), [PRD-245](PRD-245-export-contract.md) for R2

## Context
Work can be written in Arabic or English. Users need one place to find it.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Include readable Docs in Arabic and English search and in authorized Workspace exports. Include readable relationships and custom field values. Exclude private page titles, snippets, counts and inaccessible linked values.

## Consequences
A protected page cannot be reconstructed from a search or export excerpt.

## Acceptance criteria
- **Given** a readable Doc matches Arabic text, **When** search runs, **Then** the matching page appears.
- **Given** an authorized export includes a task relationship, **When** its target is private, **Then** the target is withheld.
- **Given** access to a page expires, **When** the export is delivered, **Then** the page is excluded.
