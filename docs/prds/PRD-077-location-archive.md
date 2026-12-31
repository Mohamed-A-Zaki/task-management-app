# PRD-077: Archived locations remain searchable without a retention deadline

- **Status:** Superseded by [PRD-313](PRD-313-r1-location-archive.md)
- **Release successors:** R1 [PRD-313](PRD-313-r1-location-archive.md), R2 [PRD-355](PRD-355-r2-all-space-activation-paths-share-the-commercial-cap.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md), [PRD-073](PRD-073-active-space-limit.md), [PRD-078](PRD-078-location-trash.md)

## Context
Finished projects can clutter active navigation. Teams may still need their history long after completion.

## Options offered and your choice
The user approved the recovery rules for [Spaces](https://help.clickup.com/hc/en-us/articles/6309342765079-Archive-or-restore-Spaces) and [Folders and Lists](https://help.clickup.com/hc/en-us/articles/6308811160599-Archive-or-restore-Folders-Subfolders-and-Lists) within existing permissions. Location management requires full permission. Assumed default, confirmed by the user in the summary.

## Decision
Users with full permission can archive Spaces, Folders, Subfolders and Lists. Archived locations disappear from normal browsing but remain searchable within existing permissions. Authorized users can unarchive without a time limit subject to the active Space cap.

## Consequences
Archiving preserves content and does not start the Trash clock.

## Acceptance criteria
- **Given** a populated List, **When** an authorized user archives it, **Then** it disappears from normal browsing but permitted users can find its content in search.
- **Given** an archived private Folder, **When** a user lacking access searches for it, **Then** it remains hidden.
- **Given** a location archived for more than 30 days, **When** an authorized user unarchives it within plan limits, **Then** its content returns to normal browsing.
- **Given** a Free workspace already at its active Space cap, **When** someone attempts to unarchive a Space, **Then** it stays archived.
