# PRD-072: Favorites are private shortcuts to accessible locations

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-009](../features/FEAT-009-spaces-and-folders.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-064](PRD-064-internal-links.md), [PRD-071](PRD-071-personal-ordering.md)

## Context
People revisit a few locations frequently. Saving a shortcut should not change shared work.

## Options offered and your choice
The user adopted [personal favorites](https://help.clickup.com/hc/en-us/articles/6308862167575-Favorites) subject to existing access rules.

## Decision
Each user may add accessible Spaces, Folders, Subfolders and Lists to private favorites. Removing a favorite changes neither the location nor its permissions.

## Consequences
A saved shortcut never grants access after permission is lost.

## Acceptance criteria
- **Given** two people sharing a Space, **When** one favorites a Subfolder, **Then** only that person sees it in their favorites.
- **Given** a saved List, **When** the user removes its favorite, **Then** the List and its permissions remain unchanged.
- **Given** a favorited private Folder, **When** the user loses access, **Then** the shortcut cannot disclose or open that Folder.
