# PRD-313: Archived locations stay searchable without an expiry

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md), [PRD-078](PRD-078-location-trash.md), supersedes [PRD-077](PRD-077-location-archive.md) for R1

## Context
Finished projects can clutter active navigation. Teams may still need their history long after completion.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Full permission permits archiving Spaces, Folders, Subfolders and Lists. Hide archived locations from normal browsing, preserve authorized search and allow authorized unarchiving without expiry.

## Consequences
Search can recover a long-archived location without restoring visibility to ordinary navigation.

## Acceptance criteria
- **Given** a populated List, **When** an authorized user archives it, **Then** it disappears from normal browsing but permitted users can find its content in search.
- **Given** an archived private Folder, **When** a user lacking access searches for it, **Then** it remains hidden.
- **Given** a location archived for more than 30 days, **When** an authorized user unarchives it, **Then** its content returns to normal browsing.
